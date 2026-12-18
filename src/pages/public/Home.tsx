import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GameGrid } from '../../components/shared/GameGrid';
import { SEOHead } from '../../components/shared/SEOHead';
import { Button } from '../../components/ui/Button';
import { STUDIO_ASSETS } from '../../content/assets';
import { useContent } from '../../hooks/useContent';

const HOME_FAQS = [
  {
    q: 'بازی‌های کندی گیم (CandyGame) رو از کجا دانلود کنیم؟',
    a: 'همه بازی‌های اندرویدی ما مثل «مغز قهرمان» و «استیک من قهرمان» به‌صورت رایگان توی کافه‌بازار، مایکت و گوگل‌پلی قابل دریافتن.',
  },
  {
    q: 'آیا بازی مغز قهرمان بدون اینترنت کار می‌کنه؟',
    a: 'آره! مغز قهرمان کاملاً آفلاینه و توی مترو، سفر یا هر جایی که نت نداری بدون هیچ مشکلی می‌تونی بازیش کنی.',
  },
  {
    q: 'بازی استیک من قهرمان مناسب چه سنیه؟',
    a: 'استیک من قهرمان یه محیط امن، شاد و ساده داره که مخصوص بچه‌ها و همه کسایی ساخته شده که عاشق نقاشی و رنگ‌آمیزی‌ان.',
  },
  {
    q: 'چطور می‌تونیم به تیم کندی گیم پیشنهاد بدیم یا باگ گزارش کنیم؟',
    a: 'خیلی راحت از صفحه تماس با ما داخل سایت یا ایمیل support@candygame.bond برامون پیام بفرست؛ سریع می‌خونیمش.',
  },
];

export const Home: React.FC = () => {
  const { store } = useContent();
  const [heroFallbackFailed, setHeroFallbackFailed] = useState(false);
  if (!store) return null;

  const page = store.pages.home;
  const publishedGames = store.games
    .filter((g) => g.status === 'published')
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const featuredGames = publishedGames.filter((g) => g.featured);
  const displayGames = featuredGames.length > 0 ? featuredGames : publishedGames;

  const featuredSection = page.sections.featuredGames;
  const pillarsSection = page.sections.craftPillars;
  const ctaSection = page.sections.studioCta;

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://candystudio.ir/#organization',
        name: store.studio.studioName || 'کندی گیم',
        url: 'https://candystudio.ir/',
        logo: 'https://candystudio.ir/assets/aistudio/Candy_Team_Game_Studio_Logo_c7b30204.webp',
        email: store.contact.email || 'support@candygame.bond',
        description: store.studio.shortBio,
        sameAs: store.contact.socialLinks.map((s) => s.url).filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': 'https://candystudio.ir/#website',
        name: store.studio.studioName || 'کندی گیم',
        url: 'https://candystudio.ir/',
        inLanguage: 'fa-IR',
        publisher: { '@id': 'https://candystudio.ir/#organization' },
      },
      {
        '@type': 'ItemList',
        name: 'بازی‌های خفن اندروید کندی گیم',
        itemListElement: displayGames.map((g, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'MobileApplication',
            name: g.name,
            applicationCategory: 'GameApplication',
            operatingSystem: g.platform.join(', ') || 'Android',
            url: `https://candystudio.ir/${g.slug}.html`,
            description: g.shortDescription,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead seo={store.seo.pages.home || page.seo} jsonLd={homeJsonLd} />

      {/* بخش هیرو */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            {page.hero.subheading ? (
              <p className="text-sm font-semibold text-[#BDA7FF]">
                {page.hero.subheading}
              </p>
            ) : null}

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] xl:text-[58px] font-bold text-white leading-[1.2] text-balance">
              {page.hero.heading}
            </h1>

            <p className="text-base sm:text-lg text-[#cbc3d6] leading-relaxed max-w-2xl">
              {page.hero.body}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {page.hero.primaryCtaLabel ? (
                <Link to={page.hero.primaryCtaPath || '/games'}>
                  <Button
                    variant="primary"
                    size="lg"
                    rightIcon={<ArrowRight size={17} className="rtl:rotate-180" />}
                  >
                    {page.hero.primaryCtaLabel}
                  </Button>
                </Link>
              ) : null}

              {page.hero.secondaryCtaLabel ? (
                <Link to={page.hero.secondaryCtaPath || '/about'}>
                  <Button variant="secondary" size="lg">
                    {page.hero.secondaryCtaLabel}
                  </Button>
                </Link>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-[2rem] overflow-hidden border border-[#BDA7FF]/20 bg-gradient-to-br from-[#272143] via-[#1f1a35] to-[#151123] shadow-[0_18px_45px_-10px_rgba(10,8,18,0.75)]">
              {!heroFallbackFailed ? (
                <img
                  src={page.hero.image || STUDIO_ASSETS.homeHeroStudio.url}
                  alt="میز کار استودیو بازی‌سازی موبایل کندی گیم با بازی‌های فکری و رنگ‌آمیزی"
                  width={1200}
                  height={900}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const fallback = STUDIO_ASSETS.homeHeroStudio.url;
                    if (e.currentTarget.getAttribute('src') !== fallback) {
                      e.currentTarget.src = fallback;
                    } else {
                      setHeroFallbackFailed(true);
                    }
                  }}
                />
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* بازی‌های برگزیده */}
      {featuredSection ? (
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 lg:py-20 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              {featuredSection.subheading ? (
                <p className="text-xs font-semibold text-[#BDA7FF]">
                  {featuredSection.subheading}
                </p>
              ) : null}
              <h2 className="font-display text-3xl sm:text-[38px] font-bold text-white leading-tight">
                {featuredSection.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed">
                {featuredSection.body}
              </p>
            </div>

            {featuredSection.primaryCtaLabel ? (
              <Link to={featuredSection.primaryCtaPath || '/games'}>
                <Button
                  variant="secondary"
                  size="md"
                  rightIcon={<ArrowRight size={15} className="rtl:rotate-180" />}
                >
                  {featuredSection.primaryCtaLabel}
                </Button>
              </Link>
            ) : null}
          </div>

          <GameGrid games={displayGames} categories={store.categories} />
        </section>
      ) : null}

      {/* ستون‌های ساخت استودیو */}
      {pillarsSection ? (
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 lg:py-20 border-t border-white/5">
          <div className="space-y-2 max-w-2xl mb-10">
            {pillarsSection.subheading ? (
              <p className="text-xs font-semibold text-[#BDA7FF]">
                {pillarsSection.subheading}
              </p>
            ) : null}
            <h2 className="font-display text-3xl sm:text-[38px] font-bold text-white leading-tight">
              {pillarsSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed">
              {pillarsSection.body}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(pillarsSection.items || []).map((item) => (
              <div
                key={item.id}
                className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col"
              >
                {item.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#cbc3d6] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* سوالات پرتکرار */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 lg:py-16 border-t border-white/5">
        <div className="space-y-2 max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#BDA7FF]">سوال‌های رایج</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            چند تا سوال که شاید برات پیش بیاد
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {HOME_FAQS.map((faq) => (
            <article
              key={faq.q}
              className="candy-glass-card rounded-[1.75rem] p-6 space-y-2"
            >
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                {faq.q}
              </h3>
              <p className="text-sm text-[#cbc3d6] leading-relaxed">{faq.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* دعوت به اقدام پایانی */}
      {ctaSection ? (
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pb-20 pt-6">
          <div className="candy-glass-card rounded-[2.5rem] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              {ctaSection.subheading ? (
                <p className="text-xs font-semibold text-[#BDA7FF]">
                  {ctaSection.subheading}
                </p>
              ) : null}
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {ctaSection.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed">
                {ctaSection.body}
              </p>
            </div>
            {ctaSection.primaryCtaLabel ? (
              <Link to={ctaSection.primaryCtaPath || '/contact'} className="shrink-0">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight size={17} className="rtl:rotate-180" />}
                >
                  {ctaSection.primaryCtaLabel}
                </Button>
              </Link>
            ) : null}
          </div>
        </section>
      ) : null}
    </>
  );
};
