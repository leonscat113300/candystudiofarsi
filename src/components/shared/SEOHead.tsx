import React, { useEffect } from 'react';
import { SEOData } from '../../types/content';
import { STUDIO_ASSETS } from '../../content/assets';

export const DEFAULT_SITE_ORIGIN = 'https://candystudio.ir';

export function getActiveSiteOrigin(): string {
  if (typeof window === 'undefined') return DEFAULT_SITE_ORIGIN;
  const host = window.location.hostname || '';
  if (
    !host ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.run.app')
  ) {
    return DEFAULT_SITE_ORIGIN;
  }
  return window.location.origin;
}

export const SITE_ORIGIN = DEFAULT_SITE_ORIGIN;

export interface SEOHeadProps {
  seo?: Partial<SEOData>;
  fallbackTitle?: string;
  fallbackDescription?: string;
  robots?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
): void {
  if (!content) return;
  let el = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function resolveAbsoluteUrl(value?: string, fallbackPath?: string): string {
  const origin = getActiveSiteOrigin();
  const dynamicPath =
    typeof window !== 'undefined' && window.location.pathname
      ? window.location.pathname
      : '/';
  const raw = (value || fallbackPath || dynamicPath).trim();
  if (/^https?:\/\//i.test(raw)) return raw;
  const cleaned = raw.startsWith('./') ? raw.slice(1) : raw;
  return `${origin}${cleaned.startsWith('/') ? cleaned : `/${cleaned}`}`;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  seo,
  fallbackTitle = 'کندی گیم (CandyGame) — استودیو بازی‌سازی موبایل',
  fallbackDescription = 'بازی‌های فکری و رنگ‌آمیزی اندروید مثل مغز قهرمان و استیک من قهرمان رو از استودیو کندی گیم بشناس؛ دانلود رایگان از کافه‌بازار، مایکت و گوگل‌پلی.',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  jsonLd,
}) => {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';
  const keywordsString = (seo?.keywords || []).join(', ');

  useEffect(() => {
    const title = seo?.title || fallbackTitle;
    const description = seo?.description || fallbackDescription;
    const resolvedCanonical = resolveAbsoluteUrl(seo?.canonicalUrl);
    const resolvedImage = resolveAbsoluteUrl(
      seo?.ogImage || STUDIO_ASSETS.homeHeroStudio.url
    );

    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', robots);
    if (keywordsString) {
      upsertMetaTag('name', 'keywords', keywordsString);
    }

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', 'کندی گیم — CandyGame');
    upsertMetaTag('property', 'og:locale', 'fa_IR');
    upsertMetaTag('property', 'og:locale:alternate', 'en_US');
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', resolvedCanonical);
    upsertMetaTag('property', 'og:image', resolvedImage);
    upsertMetaTag('property', 'og:image:secure_url', resolvedImage);
    upsertMetaTag('property', 'og:image:alt', title);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', resolvedImage);
    upsertMetaTag('name', 'twitter:image:alt', title);

    upsertLinkTag('canonical', resolvedCanonical);
    upsertLinkTag('alternate', resolvedCanonical, 'fa');
    upsertLinkTag('alternate', resolvedCanonical, 'x-default');

    if (jsonLdString) {
      let ldScript = document.getElementById('cg-jsonld');
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.setAttribute('id', 'cg-jsonld');
        ldScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = jsonLdString;
    }
  }, [
    seo?.title,
    seo?.description,
    seo?.canonicalUrl,
    seo?.ogImage,
    keywordsString,
    fallbackTitle,
    fallbackDescription,
    robots,
    jsonLdString,
  ]);

  return null;
};
