import { SiteSEOConfig } from '../types/content';
import { STUDIO_ASSETS } from './assets';

export const INITIAL_SEO_CONFIG: SiteSEOConfig = {
  siteName: 'کندی گیم (CandyGame)',
  titleTemplate: '%s | کندی گیم',
  defaultSeo: {
    title: 'کندی گیم (CandyGame) — استودیو بازی‌سازی موبایل',
    description:
      'بازی‌های فکری و رنگ‌آمیزی اندروید مثل مغز قهرمان و استیک من قهرمان رو از استودیو کندی گیم بشناس؛ دانلود رایگان از کافه‌بازار، مایکت و گوگل‌پلی.',
    canonicalUrl: '/',
    ogImage: STUDIO_ASSETS.homeHeroStudio.url,
    keywords: [
      'کندی گیم',
      'استودیو کندی گیم',
      'CandyGame',
      'Candy Studio',
      'candystudio.ir',
      'بازی اندروید',
      'دانلود بازی کافه بازار',
      'دانلود بازی مایکت',
      'گوگل پلی',
      'مغز قهرمان',
      'استیک من قهرمان',
      'چالش هوش',
      'Brain Challenge',
      'دنیای رنگ‌ها',
      'Color World',
      'بازی فکری آفلاین',
      'بازی رنگ‌آمیزی بچه‌ها',
    ],
  },
  pages: {
    home: {
      title: 'کندی گیم (CandyGame) — استودیو بازی‌سازی موبایل',
      description:
        'بازی‌های فکری و رنگ‌آمیزی اندروید مثل مغز قهرمان و استیک من قهرمان رو از استودیو کندی گیم بشناس؛ دانلود رایگان از کافه‌بازار، مایکت و گوگل‌پلی.',
      canonicalUrl: '/',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'کندی گیم',
        'CandyGame',
        'Candy Studio',
        'candystudio.ir',
        'استودیو بازی‌سازی موبایل',
        'بازی فکری اندروید',
        'مغز قهرمان',
        'استیک من قهرمان',
        'چالش هوش',
        'دنیای رنگ‌ها',
        'کافه بازار',
        'مایکت',
      ],
    },
    games: {
      title: 'بازی‌های اندروید کندی گیم — کافه‌بازار، مایکت و گوگل‌پلی',
      description:
        'همه بازی‌های اندرویدی کندی گیم (CandyGame) رو یه جا ببین و نسخه رایگان مغز قهرمان و استیک من قهرمان رو از کافه‌بازار، مایکت یا گوگل‌پلی بگیر.',
      canonicalUrl: '/games.html',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'بازی‌های کندی گیم',
        'CandyGame games',
        'لیست بازی اندروید',
        'مغز قهرمان کافه بازار',
        'استیک من قهرمان مایکت',
        'بازی کژوال اندروید',
      ],
    },
    'brain-challenge': {
      title: 'هوش قهرمان (چالش هوش) — بازی فکری آفلاین | کندی گیم',
      description:
        'فکر می‌کنی به‌اندازه کافی باهوشی؟ با حل معماهای خلاقانه، چالش‌های فکری عجیب و بازی‌های سرگرم‌کننده در هوش قهرمان، هوش و قدرت تمرکزت رو به چالش بکش!',
      canonicalUrl: '/brain-challenge.html',
      ogImage: STUDIO_ASSETS.brainChallengeIcon.url,
      keywords: [
        'هوش قهرمان',
        'مغز قهرمان',
        'چالش هوش',
        'Brain Challenge',
        'بازی معمایی',
        'بازی فکری آفلاین اندروید',
        'کافه بازار چالش هوش',
        'مایکت چالش هوش',
      ],
    },
    'color-world': {
      title: 'استیک من نقاش (دنیای رنگ‌ها) — بازی رنگ‌آمیزی | کندی گیم',
      description:
        'با بازی استیک من نقاش وارد دنیای رنگارنگ نقاشی و خلاقیت شو! تصاویر بامزه، حیوانات دوست‌داشتنی، قلعه‌های افسانه‌ای و شخصیت‌های کارتونی رو با رنگ‌های شاد رنگ‌آمیزی کن.',
      canonicalUrl: '/color-world.html',
      ogImage: STUDIO_ASSETS.colorWorldIcon.url,
      keywords: [
        'استیک من نقاش',
        'دنیای رنگ‌ها',
        'Color World',
        'بازی رنگ‌آمیزی بچه‌ها',
        'نقاشی اندروید',
        'بازی رنگ‌آمیزی کافه بازار',
        'مایکت دنیای رنگ‌ها',
      ],
    },
    about: {
      title: 'درباره کندی گیم (CandyGame) — استودیو بازی‌سازی موبایل',
      description:
        'داستان استودیو مستقل کندی گیم و روش طراحی بازی‌های لمسی و خوش‌ساخت اندرویدی ما رو برای بازیکن‌های ایران و سراسر جهان بخون.',
      canonicalUrl: '/about.html',
      ogImage: STUDIO_ASSETS.aboutStudioStory.url,
      keywords: [
        'درباره کندی گیم',
        'About CandyGame',
        'استودیو بازی‌سازی موبایل',
        'ساخت بازی اندروید',
        'داستان کندی گیم',
      ],
    },
    contact: {
      title: 'تماس با کندی گیم — پشتیبانی بازی‌ها و همکاری',
      description:
        'پیشنهاد یا سوالی درباره مغز قهرمان و استیک من قهرمان داری؟ مستقیم از فرم سایت یا ایمیل support@candygame.bond با تیم کندی گیم در ارتباط باش.',
      canonicalUrl: '/contact.html',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'تماس با کندی گیم',
        'Contact CandyGame',
        'support@candygame.bond',
        'پشتیبانی کندی گیم',
        'ارتباط با استودیو بازی‌سازی',
      ],
    },
  },
};
