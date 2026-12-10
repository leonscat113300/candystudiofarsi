import React from 'react';
import { SEOData } from '../../types/content';
import { FormInput } from '../ui/FormInput';
import { FormTextarea } from '../ui/FormTextarea';
import { ImageUploader } from '../ui/ImageUploader';

export interface SEOFormProps {
  value: SEOData;
  onChange: (next: SEOData) => void;
  siteName?: string;
}

export const SEOForm: React.FC<SEOFormProps> = ({
  value,
  onChange,
  siteName = 'کندی گیم',
}) => {
  const fmt = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

  return (
    <div className="space-y-5">
      <FormInput
        label="عنوان متا (Meta Title)"
        value={value.title}
        onChange={(e) => onChange({ ...value, title: e.target.value })}
        placeholder={`${siteName} — عنوان صفحه`}
        helperText={`${fmt(value.title.length)} از ۶۰ کاراکتر پیشنهادی`}
      />

      <FormTextarea
        label="توضیحات متا (Meta Description)"
        rows={3}
        value={value.description}
        onChange={(e) => onChange({ ...value, description: e.target.value })}
        placeholder="خلاصه کوتاه برای موتورهای جستجو و پیش‌نمایش شبکه‌های اجتماعی"
        helperText={`${fmt(value.description.length)} از ۱۶۰ کاراکتر پیشنهادی`}
      />

      <FormInput
        label="نشانی کانونیکال (Canonical URL)"
        dir="ltr"
        value={value.canonicalUrl || ''}
        onChange={(e) => onChange({ ...value, canonicalUrl: e.target.value })}
        placeholder="/games/brain-challenge"
      />

      <ImageUploader
        label="تصویر اشتراک‌گذاری (OpenGraph)"
        value={value.ogImage || ''}
        onChange={(ogImage) => onChange({ ...value, ogImage })}
        helperText="مسیر تصویر اختیاری برای کارت‌های اشتراک‌گذاری در شبکه‌های اجتماعی."
      />

      <div className="rounded-2xl bg-[#151123] border border-[#BDA7FF]/15 p-4 space-y-1.5">
        <p className="text-xs font-semibold text-[#BDA7FF]">پیش‌نمایش نتیجه جستجو</p>
        <p className="text-base font-medium text-[#cebdff] truncate">
          {value.title || 'صفحه بدون عنوان'}
        </p>
        <p className="text-xs text-emerald-300/80 truncate" dir="ltr">
          https://candystudio.ir{value.canonicalUrl || '/'}
        </p>
        <p className="text-xs text-[#cbc3d6] line-clamp-2">
          {value.description || 'هنوز توضیحاتی ثبت نشده است.'}
        </p>
      </div>
    </div>
  );
};
