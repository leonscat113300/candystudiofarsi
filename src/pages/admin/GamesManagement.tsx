import React, { useEffect, useMemo, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Edit3, ExternalLink, PlusCircle, Trash2 } from 'lucide-react';
import { AdminOutletContext } from '../../app/layouts/AdminLayout';
import { GameIcon } from '../../components/shared/GameIcon';
import { Button } from '../../components/ui/Button';
import { ConfirmationDialog } from '../../components/ui/ConfirmationDialog';
import { FilterDropdown } from '../../components/ui/FilterDropdown';
import { Pagination } from '../../components/ui/Pagination';
import { SearchInput } from '../../components/ui/SearchInput';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Toast } from '../../components/ui/Toast';
import { useContent } from '../../hooks/useContent';
import { Game } from '../../types/content';

export const GamesManagement: React.FC = () => {
  const { setHeaderMeta } = useOutletContext<AdminOutletContext>();
  const { store, updateGame, deleteGame } = useContent();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'order' | 'name-asc' | 'name-desc'>('order');
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<Game | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    setHeaderMeta({
      title: 'مدیریت بازی‌ها',
      subtitle: 'بگرد، فیلتر کن، مرتب کن و بازی‌های کندی گیم رو ویرایش کن',
      action: (
        <Link to="/admin/games/new">
          <Button variant="primary" size="sm" leftIcon={<PlusCircle size={15} />}>
            بازی جدید
          </Button>
        </Link>
      ),
    });
  }, [setHeaderMeta]);

  const pageSize = store?.settings.gamesPerPage || 8;

  const filtered = useMemo(() => {
    const list = [...(store?.games || [])].filter((g) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.slug.toLowerCase().includes(q) ||
        g.shortDescription.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === 'all' || g.categoryId === categoryFilter;
      const matchesStatus = statusFilter === 'all' || g.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });

    if (sortBy === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name, 'fa'));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name, 'fa'));
    } else {
      list.sort((a, b) => a.displayOrder - b.displayOrder);
    }

    return list;
  }, [store?.games, search, categoryFilter, statusFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  if (!store) return null;

  return (
    <div className="space-y-6">
      <div className="candy-glass-card rounded-[2rem] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="w-full lg:w-72">
          <SearchInput
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            placeholder="اسم بازی رو بگرد..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {store.categories.length > 0 ? (
            <FilterDropdown
              label="دسته‌بندی"
              value={categoryFilter}
              onChange={(v) => {
                setCategoryFilter(v);
                setPage(1);
              }}
              options={[
                { value: 'all', label: 'همه دسته‌ها' },
                ...store.categories.map((c) => ({ value: c.id, label: c.name })),
              ]}
            />
          ) : null}
          <FilterDropdown
            label="وضعیت"
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
            options={[
              { value: 'all', label: 'همه وضعیت‌ها' },
              { value: 'published', label: 'منتشرشده' },
              { value: 'draft', label: 'پیش‌نویس' },
            ]}
          />
          <FilterDropdown
            label="مرتب‌سازی"
            value={sortBy}
            onChange={(v) => setSortBy(v as typeof sortBy)}
            options={[
              { value: 'order', label: 'ترتیب نمایش' },
              { value: 'name-asc', label: 'اسم (الف تا ی)' },
              { value: 'name-desc', label: 'اسم (ی تا الف)' },
            ]}
          />
        </div>
      </div>

      <div className="candy-glass-card rounded-[2rem] p-5 sm:p-6 overflow-hidden">
        {paginated.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-white">
              هیچ بازی‌ای با این فیلترها پیدا نشد!
            </p>
            <p className="text-sm text-[#cbc3d6]">
              عبارت جستجو رو عوض کن یا یه بازی جدید بساز.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-semibold text-[#948e9f]">
                  <th className="py-3 pe-4 text-start">بازی</th>
                  {store.categories.length > 0 ? (
                    <th className="py-3 px-4 text-start">دسته‌بندی</th>
                  ) : null}
                  <th className="py-3 px-4 text-start">پلتفرم / استورها</th>
                  <th className="py-3 px-4 text-start">وضعیت</th>
                  <th className="py-3 ps-4 text-end">کارها</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {paginated.map((game) => {
                  const category = store.categories.find(
                    (c) => c.id === game.categoryId
                  );
                  return (
                    <tr
                      key={game.id}
                      className="hover:bg-[#272143]/40 transition-colors"
                    >
                      <td className="py-4 pe-4">
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <GameIcon game={game} size="sm" />
                          <div>
                            <p className="font-display font-semibold text-white">
                              {game.name}
                            </p>
                            <p className="text-xs text-[#948e9f]" dir="ltr">
                              /games/{game.slug}
                            </p>
                          </div>
                        </div>
                      </td>
                      {store.categories.length > 0 ? (
                        <td className="py-4 px-4 text-[#cbc3d6] whitespace-nowrap">
                          {category?.name || '—'}
                        </td>
                      ) : null}
                      <td className="py-4 px-4 text-[#cbc3d6] whitespace-nowrap">
                        {game.platform.join('، ')} · {game.storeName}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={async () => {
                            const nextStatus =
                              game.status === 'published' ? 'draft' : 'published';
                            await updateGame(game.id, { status: nextStatus });
                            setToast(
                              `وضعیت «${game.name}» به ${
                                nextStatus === 'published' ? 'منتشرشده' : 'پیش‌نویس'
                              } تغییر یافت.`
                            );
                          }}
                          title="برای تغییر وضعیت منتشرشده / پیش‌نویس کلیک کنید"
                          className="cursor-pointer"
                        >
                          <StatusBadge status={game.status} />
                        </button>
                      </td>
                      <td className="py-4 ps-4 text-end whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to={`/games/${game.slug}`}
                            aria-label={`مشاهده ${game.name}`}
                            className="p-2 rounded-full bg-[#151123] border border-[#BDA7FF]/20 text-[#cbc3d6] hover:text-white"
                          >
                            <ExternalLink size={14} />
                          </Link>
                          <Link
                            to={`/admin/games/${game.id}/edit`}
                            aria-label={`ویرایش ${game.name}`}
                            className="p-2 rounded-full bg-[#151123] border border-[#BDA7FF]/20 text-[#cebdff] hover:text-white"
                          >
                            <Edit3 size={14} />
                          </Link>
                          <button
                            type="button"
                            aria-label={`حذف ${game.name}`}
                            onClick={() => setDeleteTarget(game)}
                            className="p-2 rounded-full bg-[#151123] border border-[#ffb4ab]/20 text-[#ffb4ab] hover:bg-[#93000a]/50 cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={filtered.length}
          pageSize={pageSize}
          onPageChange={setPage}
        />
      </div>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteGame(deleteTarget.id);
          setToast(`بازی «${deleteTarget.name}» حذف شد.`);
        }}
        title="حذف بازی"
        message={`آیا مطمئن هستید که می‌خواهید «${deleteTarget?.name}» را از کاتالوگ حذف کنید؟ این عملیات قابل بازگشت نیست.`}
        confirmLabel="حذف بازی"
      />

      {toast ? <Toast message={toast} onDismiss={() => setToast('')} /> : null}
    </div>
  );
};
