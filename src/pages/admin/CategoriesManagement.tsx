import React, { useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ArrowDown, ArrowUp, Edit3, PlusCircle, Trash2 } from 'lucide-react';
import { AdminOutletContext } from '../../app/layouts/AdminLayout';
import { Button } from '../../components/ui/Button';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { FormInput } from '../../components/ui/FormInput';
import { FormSelect } from '../../components/ui/FormSelect';
import { FormTextarea } from '../../components/ui/FormTextarea';
import { Modal } from '../../components/ui/Modal';
import { SearchInput } from '../../components/ui/SearchInput';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Toast } from '../../components/ui/Toast';
import { useContent } from '../../hooks/useContent';
import { Category } from '../../types/content';

export const CategoriesManagement: React.FC = () => {
  const { setHeaderMeta } = useOutletContext<AdminOutletContext>();
  const { store, createCategory, updateCategory, deleteCategory } = useContent();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [toast, setToast] = useState('');

  const [formName, setFormName] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formStatus, setFormStatus] = useState<Category['status']>('active');

  const openCreateModal = () => {
    setEditing(null);
    setFormName('');
    setFormSlug('');
    setFormDesc('');
    setFormStatus('active');
    setModalOpen(true);
  };

  useEffect(() => {
    setHeaderMeta({
      title: 'مدیریت دسته‌بندی‌ها',
      subtitle: 'افزودن، ویرایش، فعال‌سازی و تغییر ترتیب ژانرهای بازی',
      action: (
        <Button
          variant="primary"
          size="sm"
          leftIcon={<PlusCircle size={15} />}
          onClick={openCreateModal}
        >
          افزودن دسته‌بندی
        </Button>
      ),
    });
  }, [setHeaderMeta]);

  const sortedCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...(store?.categories || [])]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
  }, [store?.categories, search]);

  if (!store) return null;

  const fmt = (n: number) => new Intl.NumberFormat('fa-IR').format(n);

  const slugify = (v: string) =>
    v
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
      .replace(/^-+|-+$/g, '');

  const openEditModal = (cat: Category) => {
    setEditing(cat);
    setFormName(cat.name);
    setFormSlug(cat.slug);
    setFormDesc(cat.description);
    setFormStatus(cat.status);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editing) {
      await updateCategory(editing.id, {
        name: formName.trim(),
        slug: slugify(formSlug || formName),
        description: formDesc.trim(),
        status: formStatus,
      });
      setToast(`دسته‌بندی «${formName.trim()}» به‌روزرسانی شد.`);
    } else {
      await createCategory({
        id: `cat-${Date.now()}`,
        name: formName.trim(),
        slug: slugify(formSlug || formName),
        description: formDesc.trim(),
        displayOrder: store.categories.length + 1,
        status: formStatus,
      });
      setToast(`دسته‌بندی «${formName.trim()}» ایجاد شد.`);
    }
    setModalOpen(false);
  };

  const moveOrder = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= sortedCategories.length) return;
    const current = sortedCategories[index];
    const swap = sortedCategories[targetIdx];
    await updateCategory(current.id, { displayOrder: swap.displayOrder });
    await updateCategory(swap.id, { displayOrder: current.displayOrder });
    setToast('ترتیب دسته‌بندی‌ها به‌روزرسانی شد.');
  };

  return (
    <div className="space-y-6">
      <div className="candy-glass-card rounded-[2rem] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="w-full sm:w-80">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="جستجو در دسته‌بندی‌ها..."
          />
        </div>
        <p className="text-xs text-[#cbc3d6] tabular-nums">
          {fmt(sortedCategories.length)} تا دسته‌بندی داریم
        </p>
      </div>

      <div className="candy-glass-card rounded-[2rem] p-5 sm:p-6 divide-y divide-white/10">
        {sortedCategories.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#948e9f]">
            هنوز هیچ دسته‌بندی نساختیم!
          </p>
        ) : (
          sortedCategories.map((cat, idx) => {
            const gameCount = store.games.filter((g) => g.categoryId === cat.id).length;
            return (
              <div
                key={cat.id}
                className="py-5 first:pt-1 last:pb-1 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-lg font-semibold text-white">
                      {cat.name}
                    </h2>
                    <StatusBadge status={cat.status} />
                    <span className="text-xs text-[#948e9f] tabular-nums">
                      {fmt(gameCount)} بازی
                    </span>
                  </div>
                  <p className="text-sm text-[#cbc3d6]">{cat.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="انتقال به بالا"
                    disabled={idx === 0}
                    onClick={() => moveOrder(idx, -1)}
                    className="p-2 rounded-full bg-[#151123] border border-[#BDA7FF]/20 text-[#cbc3d6] hover:text-white disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    aria-label="انتقال به پایین"
                    disabled={idx === sortedCategories.length - 1}
                    onClick={() => moveOrder(idx, 1)}
                    className="p-2 rounded-full bg-[#151123] border border-[#BDA7FF]/20 text-[#cbc3d6] hover:text-white disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown size={14} />
                  </button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={async () => {
                      const nextStatus =
                        cat.status === 'active' ? 'inactive' : 'active';
                      await updateCategory(cat.id, { status: nextStatus });
                      setToast(
                        `وضعیت «${cat.name}» به ${
                          nextStatus === 'active' ? 'فعال' : 'غیرفعال'
                        } تغییر یافت.`
                      );
                    }}
                  >
                    {cat.status === 'active' ? 'غیرفعال کردن' : 'فعال کردن'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<Edit3 size={14} />}
                    onClick={() => openEditModal(cat)}
                  >
                    ویرایش
                  </Button>
                  <button
                    type="button"
                    aria-label={`حذف ${cat.name}`}
                    onClick={() => setDeleteTarget(cat)}
                    className="p-2 rounded-full bg-[#151123] border border-[#ffb4ab]/20 text-[#ffb4ab] hover:bg-[#93000a]/50 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'ویرایش دسته‌بندی' : 'افزودن دسته‌بندی'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <FormInput
            label="نام دسته‌بندی"
            value={formName}
            onChange={(e) => {
              setFormName(e.target.value);
              if (!editing) setFormSlug(slugify(e.target.value));
            }}
            required
          />
          <FormInput
            label="نامک (Slug)"
            dir="ltr"
            value={formSlug}
            onChange={(e) => setFormSlug(e.target.value)}
            required
          />
          <FormTextarea
            label="توضیحات"
            rows={3}
            value={formDesc}
            onChange={(e) => setFormDesc(e.target.value)}
          />
          <FormSelect
            label="وضعیت"
            value={formStatus}
            onChange={(e) => setFormStatus(e.target.value as Category['status'])}
            options={[
              { value: 'active', label: 'فعال' },
              { value: 'inactive', label: 'غیرفعال' },
            ]}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" variant="primary">
              {editing ? 'ذخیره دسته‌بندی' : 'ایجاد دسته‌بندی'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteCategory(deleteTarget.id);
          setToast(`دسته‌بندی «${deleteTarget.name}» حذف شد.`);
        }}
        title="حذف دسته‌بندی"
        message={`آیا «${deleteTarget?.name}» حذف شود؟ بازی‌های موجود در این دسته باقی می‌مانند و می‌توانید دسته‌بندی آن‌ها را تغییر دهید.`}
        confirmLabel="حذف"
      />

      {toast ? <Toast message={toast} onDismiss={() => setToast('')} /> : null}
    </div>
  );
};
