import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ExternalLink, Save } from 'lucide-react';
import { AdminOutletContext } from '../../app/layouts/AdminLayout';
import { GameIcon } from '../../components/shared/GameIcon';
import { GooglePlayIcon } from '../../components/shared/GooglePlayIcon';
import { CafeBazaarIcon, MyketIcon } from '../../components/shared/StoreIcons';
import { Button } from '../../components/ui/Button';
import { FormInput } from '../../components/ui/FormInput';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Toast } from '../../components/ui/Toast';
import { useContent } from '../../hooks/useContent';

interface DraftLinkState {
  cafeBazaarUrl: string;
  myketUrl: string;
  googlePlayUrl: string;
  packageId: string;
  storeName: string;
  version: string;
}

export const DownloadsManagement: React.FC = () => {
  const { setHeaderMeta } = useOutletContext<AdminOutletContext>();
  const { store, updateGame } = useContent();
  const [drafts, setDrafts] = useState<Record<string, DraftLinkState>>({});
  const [toast, setToast] = useState('');

  useEffect(() => {
    setHeaderMeta({
      title: 'مدیریت دانلودها و لینک استورها',
      subtitle: 'لینک کافه‌بازار، مایکت، گوگل‌پلی و نسخه هر بازی رو اینجا تنظیم کن',
    });
  }, [setHeaderMeta]);

  useEffect(() => {
    if (!store) return;
    const map: Record<string, DraftLinkState> = {};
    for (const game of store.games) {
      map[game.id] = {
        cafeBazaarUrl: game.cafeBazaarUrl || '',
        myketUrl: game.myketUrl || '',
        googlePlayUrl: game.googlePlayUrl || '',
        packageId: game.packageId || '',
        storeName: game.storeName || 'کافه‌بازار، مایکت و گوگل‌پلی',
        version: game.version || '',
      };
    }
    setDrafts(map);
  }, [store]);

  if (!store) return null;

  const isValidUrlFormat = (url: string) => {
    if (!url.trim()) return false;
    try {
      const parsed = new URL(url.trim());
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const handleSaveGameLink = async (gameId: string, gameName: string) => {
    const entry = drafts[gameId];
    if (!entry) return;
    await updateGame(gameId, {
      cafeBazaarUrl: entry.cafeBazaarUrl.trim(),
      myketUrl: entry.myketUrl.trim(),
      googlePlayUrl: entry.googlePlayUrl.trim(),
      packageId: entry.packageId.trim(),
      storeName: entry.storeName.trim() || 'کافه‌بازار، مایکت و گوگل‌پلی',
      version: entry.version.trim(),
    });
    setToast(`لینک‌های استور برای «${gameName}» ذخیره شد!`);
  };

  return (
    <div className="space-y-6">
      {store.games.map((game) => {
        const draft = drafts[game.id] || {
          cafeBazaarUrl: '',
          myketUrl: '',
          googlePlayUrl: '',
          packageId: '',
          storeName: 'کافه‌بازار، مایکت و گوگل‌پلی',
          version: '',
        };
        const bazaarOk = isValidUrlFormat(draft.cafeBazaarUrl);
        const myketOk = isValidUrlFormat(draft.myketUrl);
        const playOk = isValidUrlFormat(draft.googlePlayUrl);
        const anyConfigured = Boolean(
          draft.cafeBazaarUrl.trim() ||
            draft.myketUrl.trim() ||
            draft.googlePlayUrl.trim()
        );
        const anyValid = bazaarOk || myketOk || playOk;

        return (
          <div
            key={game.id}
            className="candy-glass-card rounded-[2rem] p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <GameIcon game={game} size="md" />
                <div>
                  <h2 className="font-display text-xl font-bold text-white">
                    {game.name}
                  </h2>
                  <p className="text-xs text-[#cbc3d6]">
                    {game.platform.join('، ')} · {game.storeName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {!anyConfigured ? (
                  <StatusBadge status="draft" label="هنوز لینکی ثبت نشده" />
                ) : anyValid ? (
                  <StatusBadge status="active" label="لینک استور ثبت شده" />
                ) : (
                  <StatusBadge status="inactive" label="فرمت لینک درست نیست" />
                )}

                {bazaarOk ? (
                  <a
                    href={draft.cafeBazaarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<CafeBazaarIcon size={15} />}
                      rightIcon={<ExternalLink size={13} />}
                    >
                      کافه‌بازار
                    </Button>
                  </a>
                ) : null}

                {myketOk ? (
                  <a
                    href={draft.myketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<MyketIcon size={15} />}
                      rightIcon={<ExternalLink size={13} />}
                    >
                      مایکت
                    </Button>
                  </a>
                ) : null}

                {playOk ? (
                  <a
                    href={draft.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={<GooglePlayIcon size={15} />}
                      rightIcon={<ExternalLink size={13} />}
                    >
                      گوگل‌پلی
                    </Button>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="لینک کافه‌بازار"
                type="url"
                dir="ltr"
                value={draft.cafeBazaarUrl}
                onChange={(e) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [game.id]: { ...draft, cafeBazaarUrl: e.target.value },
                  }))
                }
                placeholder="https://cafebazaar.ir/app/..."
              />
              <FormInput
                label="لینک مایکت"
                type="url"
                dir="ltr"
                value={draft.myketUrl}
                onChange={(e) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [game.id]: { ...draft, myketUrl: e.target.value },
                  }))
                }
                placeholder="https://myket.ir/app/..."
              />
              <FormInput
                label="لینک گوگل‌پلی"
                type="url"
                dir="ltr"
                value={draft.googlePlayUrl}
                onChange={(e) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [game.id]: { ...draft, googlePlayUrl: e.target.value },
                  }))
                }
                placeholder="https://play.google.com/store/apps/details?id=..."
              />
              <FormInput
                label="شناسه بسته اندروید (Package ID)"
                dir="ltr"
                value={draft.packageId}
                onChange={(e) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [game.id]: { ...draft, packageId: e.target.value },
                  }))
                }
                placeholder="com.candygame.title"
              />
              <FormInput
                label="نام استورها"
                value={draft.storeName}
                onChange={(e) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [game.id]: { ...draft, storeName: e.target.value },
                  }))
                }
              />
              <FormInput
                label="نسخه بازی"
                dir="ltr"
                value={draft.version}
                onChange={(e) =>
                  setDrafts((prev) => ({
                    ...prev,
                    [game.id]: { ...draft, version: e.target.value },
                  }))
                }
                placeholder="1.0.0"
              />
            </div>

            <div className="flex justify-end">
              <Button
                variant="primary"
                size="md"
                leftIcon={<Save size={15} />}
                onClick={() => handleSaveGameLink(game.id, game.name)}
              >
                ذخیره لینک استورها
              </Button>
            </div>
          </div>
        );
      })}

      {toast ? <Toast message={toast} onDismiss={() => setToast('')} /> : null}
    </div>
  );
};
