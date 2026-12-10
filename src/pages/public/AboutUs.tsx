import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpLeft, Users } from 'lucide-react';
import { SEOHead } from '../../components/shared/SEOHead';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { TEAM_MEMBERS } from '../../content/team';
import { useContent } from '../../hooks/useContent';

type AboutTab = 'studio' | 'team';

const ABOUT_TABS = [
  { id: 'studio', label: 'داستان استودیو' },
  { id: 'team', label: 'افراد تیم' },
];

export const AboutUs: React.FC = () => {
  const { store } = useContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab: AboutTab = tabParam === 'team' ? 'team' : 'studio';

  if (!store) return null;

  const setActiveTab = (tab: AboutTab) => {
    if (tab === 'team') {
      setSearchParams({ tab: 'team' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const page = store.pages.about;
  const { studio } = store;
  const storySection = page.sections.story;
  const missionSection = page.sections.missionVision;
  const visionSection = page.sections.vision;
  const valuesSection = page.sections.values;
  const teamSection = page.sections.team;
  const teamItems = teamSection?.items || [];

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'درباره کندی گیم',
        url: 'https://candystudio.ir/about.html',
        description: store.seo.pages.about?.description || studio.shortBio,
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
            name: 'ما کی هستیم؟',
            item: 'https://candystudio.ir/about.html',
          },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead seo={store.seo.pages.about || page.seo} jsonLd={aboutJsonLd} />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14 pb-20 space-y-12">
        <div className="max-w-3xl space-y-5">
          {page.hero.subheading ? (
            <p className="text-xs font-semibold text-[#BDA7FF]">
              {page.hero.subheading}
            </p>
          ) : null}
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
            {page.hero.heading}
          </h1>
          <p className="text-base sm:text-lg text-[#cbc3d6] leading-relaxed">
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
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <Tabs
            tabs={ABOUT_TABS}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as AboutTab)}
          />
        </div>

        {activeTab === 'studio' ? (
          <div className="space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col">
                {storySection?.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                    <img
                      src={storySection.image}
                      alt={storySection.heading || 'قصه ما از کجا شروع شد؟'}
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
                  <h2 className="font-display text-2xl font-bold text-white">
                    {storySection?.heading || 'قصه ما از کجا شروع شد؟'}
                  </h2>
                  <p className="text-sm text-[#cbc3d6] leading-relaxed">
                    {studio.fullStory || storySection?.body}
                  </p>
                </div>
              </div>

              <div className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col">
                {missionSection?.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                    <img
                      src={missionSection.image}
                      alt={missionSection.heading || 'ماموریتمون چیه؟'}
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
                  <h2 className="font-display text-2xl font-bold text-[#cebdff]">
                    {missionSection?.heading || 'ماموریتمون چیه؟'}
                  </h2>
                  <p className="text-sm text-[#cbc3d6] leading-relaxed">
                    {studio.mission}
                  </p>
                </div>
              </div>

              <div className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col">
                {visionSection?.image ? (
                  <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                    <img
                      src={visionSection.image}
                      alt={visionSection.heading || 'نگاهمون به آینده'}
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
                  <h2 className="font-display text-2xl font-bold text-[#cebdff]">
                    {visionSection?.heading || 'نگاهمون به آینده'}
                  </h2>
                  <p className="text-sm text-[#cbc3d6] leading-relaxed">
                    {studio.vision || visionSection?.body}
                  </p>
                </div>
              </div>
            </div>

            {valuesSection ? (
              <div className="space-y-8">
                <div className="space-y-2 max-w-2xl">
                  <h2 className="font-display text-3xl font-bold text-white">
                    {valuesSection.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed">
                    {valuesSection.body}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(valuesSection.items || []).map((val) => (
                    <div
                      key={val.id}
                      className="candy-glass-card rounded-[2rem] overflow-hidden flex flex-col"
                    >
                      {val.image ? (
                        <div className="aspect-video w-full overflow-hidden bg-[#151123] border-b border-[#BDA7FF]/10">
                          <img
                            src={val.image}
                            alt={val.title}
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
                          {val.title}
                        </h3>
                        <p className="text-sm text-[#cbc3d6] leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="space-y-2 max-w-2xl">
              {teamSection?.subheading ? (
                <p className="text-xs font-semibold text-[#BDA7FF] inline-flex items-center gap-1.5">
                  <Users size={14} />
                  <span>{teamSection.subheading}</span>
                </p>
              ) : null}
              <h2 className="font-display text-3xl font-bold text-white">
                {teamSection?.heading || 'افراد تیم کندی گیم'}
              </h2>
              <p className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed">
                {teamSection?.body ||
                  'با هم‌تیمی‌هایی آشنا شو که پشت ساخت و طراحی بازی‌های کندی گیم هستن.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teamItems.map((member, index) => {
                const profileSlug =
                  TEAM_MEMBERS[index]?.slug || member.id;
                return (
                  <article
                    key={member.id}
                    className="group candy-glass-card rounded-[2rem] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#BDA7FF]/40"
                  >
                    {member.image ? (
                      <Link
                        to={`/about/team/${profileSlug}`}
                        className="relative aspect-square w-full overflow-hidden bg-[radial-gradient(circle_at_top,#382a68_0%,#1f1a35_55%,#151123_100%)] border-b border-[#BDA7FF]/12 block"
                      >
                        <img
                          src={member.image}
                          alt={`${member.title} - ${member.label || ''}`}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </Link>
                    ) : null}

                    <div className="p-7 space-y-3 flex-1 flex flex-col">
                      <div className="space-y-1.5">
                        <h3
                          dir="ltr"
                          className="font-display text-xl font-bold text-white text-right"
                        >
                          {member.title}
                        </h3>
                        {member.label ? (
                          <p
                            dir="ltr"
                            className="text-xs font-semibold text-[#BDA7FF] text-right"
                          >
                            {member.label}
                          </p>
                        ) : null}
                      </div>

                      <p className="text-sm text-[#cbc3d6] leading-relaxed flex-1">
                        {member.description}
                      </p>

                      <div className="pt-3 border-t border-white/10">
                        <Link
                          to={`/about/team/${profileSlug}`}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#cebdff] hover:text-white transition-colors"
                        >
                          <span>بیوگرافی کامل</span>
                          <ArrowUpLeft size={15} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </>
  );
};
