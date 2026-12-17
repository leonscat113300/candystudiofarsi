import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { KeyRound, RotateCcw, Save } from 'lucide-react';
import { AdminOutletContext } from '../../app/layouts/AdminLayout';
import { Button } from '../../components/ui/Button';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { FormInput } from '../../components/ui/FormInput';
import { FormSelect } from '../../components/ui/FormSelect';
import { Toast } from '../../components/ui/Toast';
import { useContent } from '../../hooks/useContent';
import {
  changeAdminPassword,
  isNetworkOrBlockedAuthError,
} from '../../services/gmailAuth';
import { GeneralSettings as GeneralSettingsType } from '../../types/content';

export const GeneralSettings: React.FC = () => {
  const { adminUsername, setHeaderMeta } = useOutletContext<AdminOutletContext>();
  const { store, updateSettings, resetToDefaults } = useContent();

  const [draft, setDraft] = useState<GeneralSettingsType | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [credError, setCredError] = useState('');
  const [savingCreds, setSavingCreds] = useState(false);

  useEffect(() => {
    setHeaderMeta({
      title: 'تنظیمات عمومی',
      subtitle: 'تنظیمات پیش‌فرض سایت، صفحه‌بندی کاتالوگ و گزینه‌های بازنشانی داده‌ها',
    });
  }, [setHeaderMeta]);

  useEffect(() => {
    if (!store) return;
    setDraft(structuredClone(store.settings));
  }, [store]);

  if (!store || !draft) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(draft);
    setToast('تنظیمات عمومی ذخیره شد.');
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setCredError('');

    if (!currentPassword) {
      setCredError('لطفاً رمز عبور فعلی خود را وارد کنید.');
      return;
    }
    if (newPassword.length < 6) {
      setCredError('رمز عبور جدید باید دست‌کم ۶ کاراکتر باشد.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setCredError('رمز عبور جدید و تکرار آن مطابقت ندارند.');
      return;
    }

    setSavingCreds(true);
    try {
      await changeAdminPassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setToast('رمز عبور در Firebase Authentication با موفقیت تغییر کرد.');
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (isNetworkOrBlockedAuthError(err)) {
        setCredError(
          'ارتباط با سرویس احراز هویت گوگل/فایربیس برقرار نشد (احتمالاً به خاطر محدودیت آی‌پی ایران). با فیلترشکن دوباره امتحان کنید.'
        );
      } else if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setCredError('رمز عبور فعلی نادرست است.');
      } else if (code === 'auth/weak-password') {
        setCredError('لطفاً رمز عبور قوی‌تری انتخاب کنید (دست‌کم ۶ کاراکتر).');
      } else if (code === 'auth/requires-recent-login') {
        setCredError('لطفاً پیش از تغییر رمز عبور، یک بار خارج شده و دوباره وارد شوید.');
      } else {
        setCredError('تغییر رمز عبور در حال حاضر امکان‌پذیر نیست.');
      }
    } finally {
      setSavingCreds(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <form
        onSubmit={handleSave}
        className="candy-glass-card rounded-[2rem] p-6 sm:p-8 space-y-5"
      >
        <h2 className="font-display text-xl font-bold text-white">
          پیکربندی وب‌سایت
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="عنوان سایت"
            value={draft.siteTitle}
            onChange={(e) => setDraft({ ...draft, siteTitle: e.target.value })}
          />
          <FormSelect
            label="زبان وب‌سایت"
            value={draft.siteLanguage}
            onChange={(e) => setDraft({ ...draft, siteLanguage: e.target.value })}
            options={[{ value: 'fa', label: 'فارسی (fa)' }]}
          />
          <FormInput
            label="رنگ اصلی برند"
            dir="ltr"
            value={draft.primaryColor}
            onChange={(e) => setDraft({ ...draft, primaryColor: e.target.value })}
          />
          <FormInput
            label="تعداد ردیف در هر صفحه جدول مدیریت"
            type="number"
            min={2}
            max={50}
            value={draft.gamesPerPage}
            onChange={(e) =>
              setDraft({
                ...draft,
                gamesPerPage: Math.max(2, Number(e.target.value) || 8),
              })
            }
          />
        </div>

        <FormInput
          label="شناسه اندازه‌گیری گوگل آنالیتیکس (Measurement ID)"
          dir="ltr"
          value={draft.googleAnalyticsId || ''}
          onChange={(e) =>
            setDraft({ ...draft, googleAnalyticsId: e.target.value })
          }
          placeholder="G-XXXXXXXXXX (اختیاری)"
        />

        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.enableContactForm}
              onChange={(e) =>
                setDraft({ ...draft, enableContactForm: e.target.checked })
              }
              className="w-4 h-4 accent-[#7652D6] rounded"
            />
            <span className="text-sm text-[#e7defa]">
              فعال‌سازی فرم ارسال پیام در صفحه تماس با ما
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.showDraftGamesInAdminOnly}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  showDraftGamesInAdminOnly: e.target.checked,
                })
              }
              className="w-4 h-4 accent-[#7652D6] rounded"
            />
            <span className="text-sm text-[#e7defa]">
              مخفی‌سازی بازی‌های پیش‌نویس در فهرست عمومی سایت
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.maintenanceMode}
              onChange={(e) =>
                setDraft({ ...draft, maintenanceMode: e.target.checked })
              }
              className="w-4 h-4 accent-[#7652D6] rounded"
            />
            <span className="text-sm text-[#e7defa]">
              نمایش نوار اطلاع‌رسانی حالت تعمیر و نگهداری در سایت عمومی
            </span>
          </label>
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" size="lg" leftIcon={<Save size={16} />}>
            ذخیره تنظیمات
          </Button>
        </div>
      </form>

      <form
        onSubmit={handleUpdateCredentials}
        className="candy-glass-card rounded-[2rem] p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-center gap-2.5">
          <KeyRound size={18} className="text-[#cebdff]" />
          <h2 className="font-display text-xl font-bold text-white">
            رمز عبور حساب ({adminUsername || 'مدیر'})
          </h2>
        </div>
        <p className="text-sm text-[#cbc3d6]">
          رمز عبور Firebase Authentication خود را برای این حساب مدیریتی به‌روزرسانی کنید.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormInput
            label="رمز عبور فعلی"
            type="password"
            dir="ltr"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="رمز فعلی را وارد کنید"
            required
          />
          <FormInput
            label="رمز عبور جدید"
            type="password"
            dir="ltr"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="حداقل ۶ کاراکتر"
            required
          />
          <FormInput
            label="تکرار رمز عبور جدید"
            type="password"
            dir="ltr"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="رمز جدید را دوباره وارد کنید"
            required
          />
        </div>

        {credError ? <p className="text-sm text-[#ffb4ab]">{credError}</p> : null}

        <div className="flex justify-end pt-2">
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={savingCreds}
            leftIcon={<Save size={15} />}
          >
            {savingCreds ? 'در حال به‌روزرسانی...' : 'تغییر رمز عبور'}
          </Button>
        </div>
      </form>

      <div className="candy-glass-card rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-white">
            برگردوندن تنظیمات به حالت اول
          </h2>
          <p className="text-sm text-[#cbc3d6]">
            همه بازی‌ها، صفحه‌ها، سئو و مشخصات استودیو رو برگردون به حالت اولیه کندی گیم.
          </p>
        </div>
        <Button
          variant="danger"
          size="md"
          leftIcon={<RotateCcw size={15} />}
          onClick={() => setConfirmReset(true)}
        >
          بازگشت به پیش‌فرض
        </Button>
      </div>

      <ConfirmationDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={async () => {
          await resetToDefaults();
          setToast('همه چی برگشت به حالت اولیه کندی گیم!');
        }}
        title="برگردوندن اطلاعات استودیو"
        message="با این کار همه تغییراتی که تو مرورگر ذخیره کردی پاک می‌شه و متن‌های اولیه کندی گیم برمی‌گرده. مطمئنی؟"
        confirmLabel="آره، برگردون"
      />

      {toast ? <Toast message={toast} onDismiss={() => setToast('')} /> : null}
    </div>
  );
};
