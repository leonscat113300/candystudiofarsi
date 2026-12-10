import { SiteSEOConfig } from '../types/content';
import { STUDIO_ASSETS } from './assets';

export const INITIAL_SEO_CONFIG: SiteSEOConfig = {
  siteName: 'کندی گیم (CandyGame)',
  titleTemplate: '%s | کندی گیم',
  defaultSeo: {
    title: 'کندی گیم (CandyGame) — استودیو بازی‌سازی موبایل',
    description:
      'بازی‌های فکری و رنگ‌آمیزی اندروید مثل چالش هوش و دنیای رنگ‌ها رو از استودیو کندی گیم بشناس؛ دانلود رایگان از کافه‌بازار، مایکت و گوگل‌پلی.',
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
        'بازی‌های فکری و رنگ‌آمیزی اندروید مثل چالش هوش و دنیای رنگ‌ها رو از استودیو کندی گیم بشناس؛ دانلود رایگان از کافه‌بازار، مایکت و گوگل‌پلی.',
      canonicalUrl: '/',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'کندی گیم',
        'CandyGame',
        'Candy Studio',
        'candystudio.ir',
        'استودیو بازی‌سازی موبایل',
        'بازی فکری اندروید',
        'چالش هوش',
        'دنیای رنگ‌ها',
        'کافه بازار',
        'مایکت',
      ],
    },
    games: {
      title: 'بازی‌های اندروید کندی گیم — کافه‌بازار، مایکت و گوگل‌پلی',
      description:
        'همه بازی‌های اندرویدی کندی گیم (CandyGame) رو یه جا ببین و نسخه رایگان چالش هوش و دنیای رنگ‌ها رو از کافه‌بازار، مایکت یا گوگل‌پلی بگیر.',
      canonicalUrl: '/games.html',
      ogImage: STUDIO_ASSETS.homeHeroStudio.url,
      keywords: [
        'بازی‌های کندی گیم',
        'CandyGame games',
        'لیست بازی اندروید',
        'چالش هوش کافه بازار',
        'دنیای رنگ‌ها مایکت',
        'بازی کژوال اندروید',
      ],
    },
    'brain-challenge': {
      title: 'چالش هوش (Brain Challenge) — بازی فکری آفلاین | کندی گیم',
      description:
        'مغزت رو با بازی چالش هوش (Brain Challenge) محک بزن! معماهای فکری و چیستان‌های بامزه رو روی اندروید بدون نیاز به اینترنت بازی کن و لذت ببر.',
      canonicalUrl: '/brain-challenge.html',
      ogImage: STUDIO_ASSETS.brainChallengeIcon.url,
      keywords: [
        'چالش هوش',
        'Brain Challenge',
        'بازی معمایی',
        'بازی فکری آفلاین اندروید',
        'کافه بازار چالش هوش',
        'مایکت چالش هوش',
      ],
    },
    'color-world': {
      title: 'دنیای رنگ‌ها (Color World) — بازی رنگ‌آمیزی | کندی گیم',
      description:
        'وارد دنیای رنگ‌ها (Color World) از کندی گیم شو! شخصیت‌های بامزه رو نقاشی کن و با کلی رنگ شاد یه سرگرمی خلاقانه روی اندروید بساز.',
      canonicalUrl: '/color-world.html',
      ogImage: STUDIO_ASSETS.colorWorldIcon.url,
      keywords: [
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
        'پیشنهاد یا سوالی درباره چالش هوش و دنیای رنگ‌ها داری؟ مستقیم از فرم سایت یا ایمیل support@candygame.bond با تیم کندی گیم در ارتباط باش.',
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
