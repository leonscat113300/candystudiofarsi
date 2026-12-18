import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Smartphone,
  Store,
  X,
  ZoomIn,
} from 'lucide-react';
import { GameIcon } from '../../components/shared/GameIcon';
import { GooglePlayIcon } from '../../components/shared/GooglePlayIcon';
import { SEOHead } from '../../components/shared/SEOHead';
import { CafeBazaarIcon, MyketIcon } from '../../components/shared/StoreIcons';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useContent } from '../../hooks/useContent';
import { PageSlug } from '../../types/content';

export interface GameDetailViewProps {
  slug: string;
}

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderRichCopy(content: string): React.ReactNode {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed === '---') {
      return <hr key={idx} className="border-white/10 my-2" />;
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h3
          key={idx}
          className="font-display text-lg font-semibold text-[#cebdff] pt-2"
        >
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
      const text = trimmed.replace(/^#{1,2}\s+/, '');
      return (
        <h3
          key={idx}
          className={`font-display text-xl font-bold text-white${idx > 0 ? ' pt-2' : ''}`}
        >
          {text}
        </h3>
      );
    }

    const lines = trimmed.split('\n');
    const isList = lines.every((line) => line.trim().startsWith('- '));
    if (isList) {
      return (
        <ul key={idx} className="space-y-2 pe-1">
          {lines.map((line, liIdx) => (
            <li
              key={liIdx}
              className="flex items-start gap-2.5 text-sm sm:text-base text-[#cbc3d6] leading-relaxed"
            >
              <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#BDA7FF] shrink-0" />
              <span>{renderInlineBold(line.trim().slice(2))}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed"
      >
        {renderInlineBold(trimmed)}
      </p>
    );
  });
}

export const GameDetailView: React.FC<GameDetailViewProps> = ({ slug }) => {
  const { store } = useContent();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const game = store?.games.find((g) => g.slug === slug);
  const screenshotsCount = game?.screenshots.length ?? 0;

  useEffect(() => {
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null || screenshotsCount === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % screenshotsCount
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + screenshotsCount) % screenshotsCount
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIdx, screenshotsCount]);

  if (!store) return null;

  if (!game) {
    return (
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">
          این بازی پیدا نشد!
        </h1>
        <p className="text-sm text-[#cbc3d6]">
          بازی‌ای که دنبالش بودی تو لیست بازی‌های کندی گیم نیست.
        </p>
        <Link to="/games" className="inline-block">
          <Button
            variant="primary"
            leftIcon={<ArrowLeft size={16} className="rtl:rotate-180" />}
          >
            برگشت به بازی‌هامون
          </Button>
        </Link>
      </section>
    );
  }

  const category = game.categoryId
    ? store.categories.find((c) => c.id === game.categoryId)
    : undefined;
  const pageContent =
    slug === 'brain-challenge' || slug === 'color-world'
      ? store.pages[slug as PageSlug]
      : undefined;

  const displayName = pageContent?.hero.heading || game.name;
  const overviewHeading =
    pageContent?.sections.overview?.heading || 'داستان بازی چیه؟';
  const highlightsHeading =
    pageContent?.sections.highlights?.heading || 'چرا انقدر باحاله؟';
  const galleryHeading =
    pageContent?.sections.gallery?.heading || 'عکس‌ها و اسکرین‌شات‌های بازی';

  const gameJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MobileApplication', 'VideoGame'],
        name: displayName,
        applicationCategory: 'GameApplication',
        operatingSystem: game.platform.join(', ') || 'Android',
        inLanguage: ['fa', 'en'],
        description: game.seo?.description || game.shortDescription,
        url: `https://candystudio.ir/${game.slug}.html`,
        ...(game.cafeBazaarUrl || game.myketUrl || game.googlePlayUrl
          ? {
              installUrl:
                game.cafeBazaarUrl || game.myketUrl || game.googlePlayUrl,
            }
          : {}),
        author: {
          '@type': 'Organization',
          name: store.studio.studioName || 'کندی گیم',
          url: 'https://candystudio.ir/',
        },
        publisher: {
          '@type': 'Organization',
          name: store.studio.studioName || 'کندی گیم',
          url: 'https://candystudio.ir/',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'خونه',
            item: 'https://candystudio.ir/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'بازی‌هامون',
            item: 'https://candystudio.ir/games.html',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: displayName,
            item: `https://candystudio.ir/${game.slug}.html`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead
        seo={game.seo}
        fallbackTitle={`${displayName} — ${store.studio.studioName}`}
        fallbackDescription={game.shortDescription}
        jsonLd={gameJsonLd}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-10 pb-20 space-y-12">
        <div>
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-sm text-[#cbc3d6] hover:text-white transition-colors"
          >
            <ArrowLeft size={16} className="rtl:rotate-180" />
            <span>برگشت به بازی‌هامون</span>
          </Link>
        </div>

        {/* معرفی بازی */}
        <div className="candy-glass-card rounded-[2.5rem] p-7 sm:p-10 lg:p-12 space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <GameIcon game={game} size="xl" />
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {category ? (
                    <StatusBadge status="tag" label={category.name} />
                  ) : null}
                  {game.featured ? (
                    <StatusBadge status="featured" label="پیشنهاد ویژه" />
                  ) : null}
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white">
                  {displayName}
                </h1>

                <p className="text-sm sm:text-base text-[#cbc3d6] max-w-2xl leading-relaxed">
                  {game.shortDescription}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#cbc3d6] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Smartphone size={14} className="text-[#BDA7FF]" />
                    پلتفرم: {game.platform.join('، ')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Store size={14} className="text-[#BDA7FF]" />
                    استورها: {game.storeName}
                  </span>
                  {game.version ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">نسخه {game.version}</span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* لینک‌های دانلود از استورها: کافه‌بازار، مایکت و گوگل‌پلی */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-medium text-[#cebdff]">
              از کدوم استور می‌خوای دانلودش کنی؟
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {game.cafeBazaarUrl ? (
                <a
                  href={game.cafeBazaarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="primary"
                    size="md"
                    leftIcon={<CafeBazaarIcon size={18} />}
                    rightIcon={<ExternalLink size={15} />}
                  >
                    دانلود از کافه‌بازار
                  </Button>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#151123] border border-[#18B85A]/30 text-xs sm:text-sm text-[#cbc3d6]">
                  <CafeBazaarIcon size={17} />
                  <span>کافه‌بازار (به‌زودی)</span>
                </span>
              )}

              {game.myketUrl ? (
                <a
                  href={game.myketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="primary"
                    size="md"
                    leftIcon={<MyketIcon size={18} />}
                    rightIcon={<ExternalLink size={15} />}
                  >
                    دانلود از مایکت
                  </Button>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#151123] border border-[#0095F6]/30 text-xs sm:text-sm text-[#cbc3d6]">
                  <MyketIcon size={17} />
                  <span>مایکت (به‌زودی)</span>
                </span>
              )}

              {game.googlePlayUrl ? (
                <a
                  href={game.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="secondary"
                    size="md"
                    leftIcon={<GooglePlayIcon size={18} />}
                    rightIcon={<ExternalLink size={15} />}
                  >
                    دانلود از گوگل‌پلی
                  </Button>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#151123] border border-[#BDA7FF]/20 text-xs sm:text-sm text-[#cbc3d6]">
                  <GooglePlayIcon size={17} />
                  <span>گوگل‌پلی (به‌زودی)</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* توضیحات و ویژگی‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">
              {overviewHeading}
            </h2>
            <div className="space-y-4">{renderRichCopy(game.fullDescription)}</div>
          </div>

          <div className="lg:col-span-5 candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-white">
                {highlightsHeading}
              </h2>
              {game.featuresIntro ? (
                <p className="text-sm text-[#cbc3d6] leading-relaxed">{game.featuresIntro}</p>
              ) : null}
            </div>

            <ul className="space-y-4">
              {game.features.map((feat, idx) => {
                const splitIdx = feat.indexOf(' — ');
                const title = splitIdx !== -1 ? feat.slice(0, splitIdx) : '';
                const desc = splitIdx !== -1 ? feat.slice(splitIdx + 3) : feat;
                return (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#e7defa]"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[#BDA7FF] shrink-0 mt-0.5"
                    />
                    <div className="space-y-0.5">
                      {title ? (
                        <p className="font-semibold text-white">{title}</p>
                      ) : null}
                      <p className="text-[#cbc3d6] leading-relaxed">{desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {game.featuresOutro ? (
              <p className="pt-4 border-t border-white/10 text-sm font-medium text-[#cebdff] leading-relaxed">
                {game.featuresOutro}
              </p>
            ) : null}
          </div>
        </div>

        {/* گالری تصاویر */}
        <div className="candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-white">
              {galleryHeading}
            </h2>
            {game.packageId ? (
              <span className="text-xs text-[#948e9f] font-mono" dir="ltr">
                {game.packageId}
              </span>
            ) : null}
          </div>

          {game.screenshots.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {game.screenshots.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`بزرگ‌نمایی ${displayName} تصویر ${idx + 1}`}
                  className="group relative rounded-2xl overflow-hidden bg-[#120e1f] border border-[#BDA7FF]/15 hover:border-[#BDA7FF]/45 aspect-[9/19] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDA7FF]"
                >
                  <img
                    src={src}
                    alt={`${displayName} تصویر ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute bottom-2.5 end-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#151123]/80 border border-[#BDA7FF]/30 text-[#e7defa] opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={15} />
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#151123] border border-dashed border-[#BDA7FF]/20 p-10 text-center space-y-2">
              <ImageIcon size={28} className="mx-auto text-[#77718B]" />
              <p className="text-sm font-medium text-[#e7defa]">
                هنوز اسکرین‌شاتی برای این بازی نذاشتیم
              </p>
              <p className="text-xs text-[#948e9f]">
                می‌تونی عکس‌های محیط بازی {displayName} رو از تو پنل مدیریت اضافه کنی.
              </p>
            </div>
          )}
        </div>
      </section>

      {lightboxIdx !== null && game.screenshots[lightboxIdx] ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`نمایش ${displayName} تصویر ${lightboxIdx + 1}`}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between mb-3 px-1"
          >
            <span className="text-xs sm:text-sm text-[#cbc3d6] tabular-nums">
              تصویر {(lightboxIdx + 1).toLocaleString('fa-IR')} از{' '}
              {game.screenshots.length.toLocaleString('fa-IR')}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="بستن پیش‌نمایش"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1d1730] border border-[#BDA7FF]/25 text-white hover:bg-[#2a2244] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex items-center justify-center gap-2 sm:gap-4 max-w-full"
          >
            {game.screenshots.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + game.screenshots.length) %
                      game.screenshots.length
                  )
                }
                aria-label="تصویر قبلی"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1d1730]/90 border border-[#BDA7FF]/30 text-white hover:bg-[#2a2244] transition-colors shrink-0"
              >
                <ChevronRight size={20} />
              </button>
            ) : null}

            <img
              src={game.screenshots[lightboxIdx]}
              alt={`${displayName} تصویر ${lightboxIdx + 1}`}
              className="max-h-[80vh] w-auto max-w-[82vw] sm:max-w-[70vw] rounded-2xl object-contain border border-[#BDA7FF]/25 shadow-2xl bg-[#120e1f]"
            />

            {game.screenshots.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % game.screenshots.length)
                }
                aria-label="تصویر بعدی"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1d1730]/90 border border-[#BDA7FF]/30 text-white hover:bg-[#2a2244] transition-colors shrink-0"
              >
                <ChevronLeft size={20} />
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
};
