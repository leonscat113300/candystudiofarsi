import { ContactInfo, StudioInfo } from '../types/content';
import { STUDIO_ASSETS } from './assets';

export const INITIAL_STUDIO_INFO: StudioInfo = {
  studioName: 'کندی گیم',
  tagline: 'دنیاهای رنگی و بازی‌های باحال، ساخته شده با عشق برای گوشی شما!',
  shortBio:
    'کندی گیم یه استودیو مستقل بازی‌سازی موبایله که کلی بازی معمایی، فکری و سرگرم‌کننده خفن برای گوشی‌های اندروید می‌سازه تا هر جا هستی باهاشون حال کنی.',
  fullStory:
    'ما تو کندی گیم با یه عشق بزرگ به بازی‌های لمسی و خوش‌دست موبایلی شروع کردیم. کارمون اینه که ایده‌های خلاقانه رو با کدنویسی تمیز قاطی کنیم و یه بازی بسازیم که از همون ثانیه اول تاچش می‌کنی، هم چشم‌نواز و رنگی‌رنگی باشه و هم روون و بی‌نقص روی گوشی‌ت اجرا بشه.',
  mission:
    'هدفمون اینه بازی‌های اندرویدی باحال، ساده و موندگاری بسازیم که هر روز یه لبخند و کلی حس خوب و کنجکاوی بیاره سراغت.',
  vision:
    'می‌خوایم یه مجموعه جمع‌وجور ولی درجه‌یک از بازی‌های فکری و کژوال بسازیم که همه‌مون با کیفیت و خوش‌ساخت بودنش بشناسیمش.',
  location: '',
  foundedYear: '',
  logo: STUDIO_ASSETS.logo.url,
};

export const INITIAL_CONTACT_INFO: ContactInfo = {
  email: 'support@candygame.bond',
  supportEmail: 'support@candygame.bond',
  phone: '',
  address: '',
  businessHours: '',
  socialLinks: [
    {
      id: 'social-instagram',
      platform: 'Instagram',
      label: 'اینستاگراممون',
      url: 'https://www.instagram.com/candystudiogame?gwpx=ODJ6cWs0Z2owbDZk',
    },
    {
      id: 'social-youtube',
      platform: 'YouTube',
      label: 'کانال یوتیوب',
      url: 'https://www.youtube.com/channel/UCIkhGA6X_ynyBiJ4RP2W2GA',
    },
  ],
  googlePlayDeveloperUrl: '',
  cafeBazaarDeveloperUrl: '',
  myketDeveloperUrl: '',
};
