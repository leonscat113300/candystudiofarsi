import { NavigationConfig } from '../types/content';

export const INITIAL_NAVIGATION: NavigationConfig = {
  headerItems: [
    { id: 'nav-home', label: 'خونه', path: '/', order: 1, visible: true },
    { id: 'nav-games', label: 'بازی‌هامون', path: '/games', order: 2, visible: true },
    { id: 'nav-about', label: 'ما کی هستیم؟', path: '/about', order: 3, visible: true },
    { id: 'nav-contact', label: 'تماس با ما', path: '/contact', order: 4, visible: true },
  ],
  ctaLabel: 'بازی‌ها رو ببین',
  ctaPath: '/games',
  footer: {
    tagline:
      'یه استودیو مستقل و پرانرژی برای ساخت بازی‌های موبایلی باحال و باکیفیت روی اندروید.',
    copyrightText: 'استودیو کندی گیم — همه حقوقش مال خودمونه.',
    columns: [
      {
        id: 'col-studio',
        title: 'استودیو',
        links: [
          { id: 'f-home', label: 'خونه', path: '/', order: 1, visible: true },
          { id: 'f-games', label: 'بازی‌هامون', path: '/games', order: 2, visible: true },
          { id: 'f-about', label: 'ما کی هستیم؟', path: '/about', order: 3, visible: true },
          { id: 'f-contact', label: 'تماس با ما', path: '/contact', order: 4, visible: true },
        ],
      },
      {
        id: 'col-games',
        title: 'بازی‌ها',
        links: [
          {
            id: 'f-brain',
            label: 'مغز قهرمان',
            path: '/games/brain-challenge',
            order: 1,
            visible: true,
          },
          {
            id: 'f-color',
            label: 'استیک من قهرمان',
            path: '/games/color-world',
            order: 2,
            visible: true,
          },
        ],
      },
    ],
  },
};
