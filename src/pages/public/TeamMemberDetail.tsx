import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Gamepad2, Quote, Sparkles } from 'lucide-react';
import { SEOHead } from '../../components/shared/SEOHead';
import { Button } from '../../components/ui/Button';
import { TEAM_MEMBERS, getTeamMemberBySlug } from '../../content/team';
import { useContent } from '../../hooks/useContent';

export const TeamMemberDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { store } = useContent();

  const member = slug ? getTeamMemberBySlug(slug) : undefined;

  if (!store) return null;

  if (!member) {
    return (
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">
          پروفایل این عضو تیم پیدا نشد!
        </h1>
        <p className="text-sm text-[#cbc3d6]">
          می‌تونی برگردی به صفحه افراد تیم و پروفایل اعضای کندی گیم رو ببینی.
        </p>
        <Link to="/about?tab=team" className="inline-block">
          <Button
            variant="primary"
            rightIcon={<ArrowRight size={16} className="rtl:rotate-180" />}
          >
            برگشت به افراد تیم
          </Button>
        </Link>
      </section>
    );
  }

  const cmsItem = store.pages.about.sections.team?.items?.find(
    (item) => item.id === member.id
  );
  const displayName = cmsItem?.title || member.englishName;
  const displayRole = cmsItem?.label || member.role;
  const displayImage = cmsItem?.image || member.image;
  const displayShortBio = cmsItem?.description || member.shortBio;
  const otherMembers = TEAM_MEMBERS.filter((m) => m.id !== member.id);

  const memberJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: displayName,
        alternateName: member.persianName,
        jobTitle: displayRole,
        description: displayShortBio,
        image: `https://candystudio.ir${displayImage.replace(/^\./, '')}`,
        worksFor: {
          '@type': 'Organization',
          name: store.studio.studioName || 'کندی گیم (CandyGame)',
          url: 'https://candystudio.ir/',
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
            name: 'ما کی هستیم؟',
            item: 'https://candystudio.ir/about.html',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: displayName,
            item: `https://candystudio.ir/#/about/team/${member.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead
        seo={{
          title: `${displayName} (${displayRole}) — تیم کندی گیم`,
          description: displayShortBio,
          ogImage: displayImage,
        }}
        jsonLd={memberJsonLd}
      />

      <section className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 pt-10 pb-20 space-y-12">
        <div>
          <Link
            to="/about?tab=team"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#BDA7FF] hover:text-white transition-colors"
          >
            <ArrowRight size={15} className="rtl:rotate-180" />
            <span>برگشت به افراد تیم</span>
          </Link>
        </div>

        <div className="candy-glass-card rounded-[2.25rem] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-square w-full max-w-[380px] mx-auto rounded-[2rem] overflow-hidden bg-[radial-gradient(circle_at_top,#382a68_0%,#1f1a35_55%,#151123_100%)] border border-[#BDA7FF]/25 shadow-[0_18px_45px_-10px_rgba(10,8,18,0.75)]">
              <img
                src={displayImage}
                alt={`${displayName} - ${displayRole}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <span
                dir="ltr"
                className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-[#7652D6]/20 text-[#cebdff] border border-[#BDA7FF]/25"
              >
                {displayRole}
              </span>
              <h1
                dir="ltr"
                className="font-display text-3xl sm:text-5xl font-bold text-white text-right"
              >
                {displayName}
              </h1>
              <p className="text-sm font-medium text-[#BDA7FF]">
                {member.persianName} · {member.persianRole} در استودیو کندی گیم
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#e7defa] leading-relaxed">
              {displayShortBio}
            </p>

            <blockquote className="rounded-2xl bg-[#151123]/80 border border-[#BDA7FF]/15 p-4 sm:p-5 flex items-start gap-3">
              <Quote size={18} className="text-[#BDA7FF] shrink-0 mt-1" />
              <p className="text-sm text-[#cbc3d6] leading-relaxed">
                {member.quote}
              </p>
            </blockquote>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-bold text-white">
              بیوگرافی کامل و مسیر کاری
            </h2>
            <div className="space-y-4">
              {member.fullBioParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[#cbc3d6] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="candy-glass-card rounded-[2rem] p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Sparkles size={18} className="text-[#BDA7FF]" />
                <span>تخصص‌ها و تمرکز کاری</span>
              </h2>
              <ul className="space-y-2.5">
                {member.specialties.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-[#e7defa]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BDA7FF] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="candy-glass-card rounded-[2rem] p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Gamepad2 size={18} className="text-[#BDA7FF]" />
                <span>بازی‌هایی که روشون کار کرده</span>
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {member.contributedGames.map((g) => (
                  <Link
                    key={g.slug}
                    to={`/games/${g.slug}`}
                    className="px-4 py-2 rounded-full bg-[#151123] border border-[#BDA7FF]/25 text-xs sm:text-sm font-medium text-[#cebdff] hover:border-[#BDA7FF]/60 hover:text-white transition-all"
                  >
                    {g.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 pt-4 border-t border-white/10">
          <h2 className="font-display text-2xl font-bold text-white">
            بقیه اعضای تیم کندی گیم
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {otherMembers.map((other) => (
              <Link
                key={other.id}
                to={`/about/team/${other.slug}`}
                className="candy-glass-card rounded-[1.75rem] p-5 flex items-center gap-4 hover:border-[#BDA7FF]/45 transition-all"
              >
                <div className="w-20 h-20 aspect-square rounded-2xl overflow-hidden shrink-0 bg-[radial-gradient(circle_at_top,#382a68_0%,#1f1a35_55%,#151123_100%)] border border-[#BDA7FF]/20">
                  <img
                    src={other.image}
                    alt={other.englishName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3
                    dir="ltr"
                    className="font-display text-lg font-bold text-white text-right truncate"
                  >
                    {other.englishName}
                  </h3>
                  <p
                    dir="ltr"
                    className="text-xs font-semibold text-[#BDA7FF] text-right"
                  >
                    {other.role}
                  </p>
                  <p className="text-xs text-[#cbc3d6] line-clamp-2">
                    {other.shortBio}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
