import { PageContent, PageSlug } from '../types/content';
import { STUDIO_ASSETS } from './assets';
import { INITIAL_SEO_CONFIG } from './seo';

export const INITIAL_PAGES: Record<PageSlug, PageContent> = {
  home: {
    slug: 'home',
    title: 'خونه',
    subtitle: 'استودیو کندی گیم',
    hero: {
      id: 'home-hero',
      heading: 'دنیاهای رنگی و بازی‌های باحال، ساخته شده برای گوشی تو!',
      subheading: 'استودیو بازی‌سازی موبایل',
      body: 'ما تو استودیو کندی گیم بازی‌های خلاقانه و باکیفیت اندرویدی می‌سازیم که هم کنترلشون روی صفحه گوشی خیلی روون و خوش‌دسته، هم دنیاهای رنگی‌رنگی و باحالی دارن. بزن بریم بازی‌هامون رو ببینیم!',
      image: STUDIO_ASSETS.homeHeroStudio.url,
      primaryCtaLabel: 'بازی‌ها رو ببین',
      primaryCtaPath: '/games',
      secondaryCtaLabel: 'ما کی هستیم؟',
      secondaryCtaPath: '/about',
    },
    sections: {
      featuredGames: {
        id: 'home-featured-games',
        heading: 'بازی‌های خفن اندرویدیمون',
        subheading: 'جدیدترین کارهای استودیو',
        body: 'همه بازی‌هامون رو جوری ساختیم که روی گوشی حسابی حال بده؛ هم سرراست و تمیزن، هم برای سرگرمی هر روز عالی‌ان.',
        primaryCtaLabel: 'همه بازی‌ها رو ببین',
        primaryCtaPath: '/games',
      },
      craftPillars: {
        id: 'home-craft-pillars',
        heading: 'ما چجوری بازی می‌سازیم؟',
        subheading: 'سبک کار ما',
        body: 'هر بازی کندی گیم حاصل کلی وسواس روی طراحی و کدنویسیه تا از همون لحظه اول که بازش می‌کنی، باهاش کیف کنی.',
        items: [
          {
            id: 'pillar-1',
            title: '۰۱. خوش‌دست روی گوشی و تبلت',
            description:
              'هر تاچ و کشیدن انگشت طوری تنظیم شده که چه با یه دست بازی کنی چه دو دستی، روی گوشی و تبلت اندرویدیت کاملاً راحت باشی.',
            image: STUDIO_ASSETS.pillarErgonomics.url,
          },
          {
            id: 'pillar-2',
            title: '۰۲. رنگ و لعاب شاد و چشم‌نواز',
            description:
              'رنگ‌های زنده، چیدمان تمیز و محیط بدون شلوغی کاری می‌کنه یه راست بری تو حس‌وحال بازی و خسته نشی.',
            image: STUDIO_ASSETS.pillarVisualIdentity.url,
          },
          {
            id: 'pillar-3',
            title: '۰۳. بازی‌هایی که دلت نمی‌خواد ولشون کنی',
            description:
              'چه معماهای چالش‌برانگیز باشه چه رنگ‌آمیزی‌های آروم‌بخش، هم برای چند دقیقه زنگ تفریح خوبه هم برای وقت‌گذرونی‌های طولانی.',
            image: STUDIO_ASSETS.pillarReplayability.url,
          },
        ],
      },
      studioCta: {
        id: 'home-studio-cta',
        heading: 'سوالی داری یا می‌خوای باهامون همکاری کنی؟',
        subheading: 'با کندی گیم در ارتباط باش',
        body: 'اگه پیشنهادی برای بازی‌ها داری، مشکلی پیش اومده یا دنبال همکاری با تیم ما هستی، همین الان بهمون پیام بده.',
        primaryCtaLabel: 'برامون پیام بفرست',
        primaryCtaPath: '/contact',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.home,
  },
  games: {
    slug: 'games',
    title: 'بازی‌هامون',
    subtitle: 'کلکسیون بازی‌های موبایل',
    hero: {
      id: 'games-hero',
      heading: 'لیست بازی‌های اندرویدمون',
      subheading: 'تو کافه‌بازار، مایکت و گوگل‌پلی',
      body: 'همه بازی‌هایی که تو استودیو کندی گیم ساختیم رو این پایین ببین. می‌تونی بینشون بگردی، جزئیاتشون رو بخونی و از استور دلخواهت دانلودشون کنی.',
    },
    sections: {
      catalogIntro: {
        id: 'games-catalog-intro',
        heading: 'ساخته شده مخصوص اندروید',
        body: 'رو هر بازی کلیک کن تا هم توضیحات کامل و ویژگی‌هاش رو ببینی، هم لینک دانلود کافه‌بازار، مایکت و گوگل‌پلی رو برداری.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.games,
  },
  'brain-challenge': {
    slug: 'brain-challenge',
    title: 'هوش قهرمان',
    subtitle: 'اندروید · کافه‌بازار، مایکت و گوگل‌پلی',
    hero: {
      id: 'brain-challenge-hero',
      heading: 'هوش قهرمان',
      subheading: 'اندروید · کافه‌بازار، مایکت و گوگل‌پلی',
      body: 'فکر می‌کنی به‌اندازه کافی باهوشی؟ 🧠 با حل معماهای خلاقانه، چالش‌های فکری عجیب و بازی‌های سرگرم‌کننده، هوش و قدرت تمرکزت رو به چالش بکش! هر مرحله یک معمای تازه و هیجان‌انگیزه که باید با کمی دقت، خلاقیت و تفکر حلش کنی.',
      primaryCtaLabel: 'دانلود از کافه‌بازار',
      primaryCtaPath: '',
      secondaryCtaLabel: 'همه بازی‌ها',
      secondaryCtaPath: '/games',
    },
    sections: {
      overview: {
        id: 'brain-challenge-overview',
        heading: 'داستان بازی چیه؟',
        body: 'خوش اومدی به بازی مغز قهرمان! یه بازی معمایی و فکری سرگرم‌کننده با مجموعه‌ای از معماهای خلاقانه، مراحل غیرمنتظره و شخصیت‌های بامزه.',
      },
      highlights: {
        id: 'brain-challenge-highlights',
        heading: 'چرا انقدر باحاله؟',
        body: 'بیا ببین چه ویژگی‌هایی چالش هوش رو انقدر جذاب و دوست‌داشتنی کرده!',
      },
      gallery: {
        id: 'brain-challenge-gallery',
        heading: 'عکس‌ها و اسکرین‌شات‌های بازی',
        body: 'تصاویر واقعی گیم‌پلی که مستقیم از پنل استودیو گذاشته می‌شه.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages['brain-challenge'],
  },
  'color-world': {
    slug: 'color-world',
    title: 'استیک من نقاش',
    subtitle: 'اندروید · کافه‌بازار، مایکت و گوگل‌پلی',
    hero: {
      id: 'color-world-hero',
      heading: 'استیک من نقاش',
      subheading: 'اندروید · کافه‌بازار، مایکت و گوگل‌پلی',
      body: '🎨 با بازی استیک من نقاش وارد دنیای رنگارنگ نقاشی و خلاقیت شو! تصاویر بامزه، حیوانات دوست‌داشتنی، قلعه‌های افسانه‌ای و شخصیت‌های کارتونی رو با رنگ‌های شاد و ابزارهای متنوع رنگ‌آمیزی کن و از هنر خودت لذت ببر! 🌈',
      primaryCtaLabel: 'دانلود از کافه‌بازار',
      primaryCtaPath: '',
      secondaryCtaLabel: 'همه بازی‌ها',
      secondaryCtaPath: '/games',
    },
    sections: {
      overview: {
        id: 'color-world-overview',
        heading: 'داستان بازی چیه؟',
        body: 'خوش اومدی به بازی استیک من نقاش؛ یه بازی رنگ‌آمیزی شاد و خلاقانه با ۲۰ دسته‌بندی متنوع و ابزارهای کامل نقاشی برای بچه‌ها.',
      },
      highlights: {
        id: 'color-world-highlights',
        heading: 'چرا بچه‌ها عاشقشن؟',
        body: 'یه دنیای پر از رنگ، خلاقیت و شادی رو تو استیک من نقاش تجربه کن!',
      },
      gallery: {
        id: 'color-world-gallery',
        heading: 'عکس‌ها و اسکرین‌شات‌های بازی',
        body: 'تصاویر واقعی گیم‌پلی که مستقیم از پنل استودیو گذاشته می‌شه.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages['color-world'],
  },
  about: {
    slug: 'about',
    title: 'ما کی هستیم؟',
    subtitle: 'تو دل استودیو کندی گیم',
    hero: {
      id: 'about-hero',
      heading: 'ما دنیاهای دیجیتال شاد و باحال می‌سازیم!',
      subheading: 'درباره کندی گیم',
      body: 'ما یه استودیو مستقل بازی‌سازی موبایلیم که تمام تمرکزمون روی ساخت بازی‌های روون، خوش‌ساخت و موندگار برای گوشی‌های اندرویدیه.',
      primaryCtaLabel: 'بازی‌هامون رو ببین',
      primaryCtaPath: '/games',
    },
    sections: {
      story: {
        id: 'about-story',
        heading: 'قصه ما از کجا شروع شد؟',
        body: 'کندی گیم دور یه ایده ساده شکل گرفت: بازی موبایلی بسازیم که به وقتت احترام بذاره و با طراحی باحال و اجرای بی‌نقص، واقعاً حالت رو خوب کنه.',
        image: STUDIO_ASSETS.aboutStudioStory.url,
      },
      missionVision: {
        id: 'about-mission-vision',
        heading: 'ماموریتمون چیه؟',
        body: 'با هنر و ذوقی که هوای بازیکن رو داره، شادی و سرگرمی واقعی بسازیم.',
        image: STUDIO_ASSETS.aboutMissionVision.url,
      },
      vision: {
        id: 'about-vision',
        heading: 'نگاهمون به آینده',
        body: 'می‌خوایم یه مجموعه جمع‌وجور ولی درجه‌یک از بازی‌های فکری و کژوال بسازیم که همه‌مون با کیفیت و خوش‌ساخت بودنش بشناسیمش.',
        image: STUDIO_ASSETS.aboutVision.url,
      },
      values: {
        id: 'about-values',
        heading: 'چیزایی که برامون خیلی مهمه',
        body: 'اصولی که تو طراحی هر مرحله، نقاشی هر کاراکتر و هر آپدیت جدید بهشون پایبندیم.',
        items: [
          {
            id: 'val-1',
            title: 'سادگی و راحتی بازیکن',
            description:
              'منوها تمیز و سرراستن، راهنمایی‌ها بی‌دردسرن و از همون ثانیه اول می‌دونی چی به چیه.',
            image: STUDIO_ASSETS.aboutValueClarity.url,
          },
          {
            id: 'val-2',
            title: 'ظرافت و خوشگلی تو جزئیات',
            description:
              'ترکیب رنگ‌های چشم‌نواز، فرم‌های بامزه و ریزه‌کاری‌هایی که بازی رو زنده می‌کنن.',
            image: STUDIO_ASSETS.aboutValueCraft.url,
          },
          {
            id: 'val-3',
            title: 'اجرای سبک و بی‌نقص',
            description:
              'بازی‌های ما سبک و بهینه ساخته می‌شن تا روی مدل‌های مختلف گوشی‌های اندرویدی خیلی نرم و روون اجرا بشن.',
            image: STUDIO_ASSETS.aboutValueEngineering.url,
          },
        ],
      },
      team: {
        id: 'about-team',
        heading: 'افراد تیم کندی گیم',
        subheading: 'تیم پشت صحنه',
        body: 'اینجا با هم‌تیمی‌هایی آشنا می‌شی که ایده‌ها رو از یه خط طرح روی کاغذ تبدیل به بازی‌های باحال و خوش‌ساخت موبایلی می‌کنن. روی هر نفر بزن تا بیوگرافی کاملش رو بخونی!',
        items: [
          {
            id: 'hossein-khan',
            title: 'Hossein Khan',
            label: 'Management & Game Design',
            description:
              'هدایت مسیر استودیو، چیدن ایده‌های تازه و طراحی مکانیک‌های سرگرم‌کننده بازی‌ها کار منه؛ حواسم هست هر مرحله از همون ثانیه اول جذاب، بالانس و خوش‌قلق باشه تا بازیکن اصلاً خسته نشه.',
            image: STUDIO_ASSETS.teamManagement.url,
          },
          {
            id: 'amirhossein-karimi',
            title: 'Amirhossein Karimi',
            label: 'Development',
            description:
              'من ایده‌ها و طرح‌ها رو با کدنویسی تبدیل به واقعیت می‌کنم! وظیفه‌م اینه که بازی‌ها بدون باگ، خیلی سبک و با فریم‌ریت روون روی همه گوشی‌های اندرویدی اجرا بشن و تاچ‌ها سریع جواب بدن.',
            image: STUDIO_ASSETS.teamDevelopment.url,
          },
          {
            id: 'amirreza-afkar',
            title: 'Amirreza Afkar',
            label: 'Art & Graphics',
            description:
              'خلق کاراکترهای بانمک، انتخاب پالت‌های رنگی شاد و طراحی گرافیک رابط کاربری با منه؛ کاری می‌کنم هر بازی یه هویت بصری زنده و چشم‌نواز داشته باشه که دلت نخواد ازش چشم برداری.',
            image: STUDIO_ASSETS.teamArtGraphics.url,
          },
        ],
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.about,
  },
  contact: {
    slug: 'contact',
    title: 'تماس با ما',
    subtitle: 'باهامون در ارتباط باش',
    hero: {
      id: 'contact-hero',
      heading: 'گپ و گفت با کندی گیم',
      subheading: 'پشتیبانی بازیکن‌ها و کارهای استودیو',
      body: 'درباره «مغز قهرمان» یا «استیک من قهرمان» نظر یا پیشنهادی داری؟ یا می‌خوای با تیم کندی گیم ارتباط بگیری؟ از فرم پایین برامون پیام بذار یا یه راست به support@candygame.bond ایمیل بزن.',
    },
    sections: {
      formIntro: {
        id: 'contact-form-intro',
        heading: 'برامون پیام بفرست',
        body: 'پیامت مستقیم میاد تو صندوق استودیو کندی گیم (support@candygame.bond). هر چی تو دلت هست رو بنویس، حتماً می‌خونیمش!',
      },
      directDetails: {
        id: 'contact-direct-details',
        heading: 'راه‌های ارتباطی ما',
        body: 'می‌تونی مستقیم بهمون ایمیل بزنی یا تو شبکه‌های اجتماعی همراهمون باشی.',
      },
    },
    seo: INITIAL_SEO_CONFIG.pages.contact,
  },
};
