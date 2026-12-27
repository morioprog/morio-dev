// Single source of truth for morio.dev content.
// To add a new service, append an object to `works`.
// To publish a work, set its `url`.
window.SITE_CONFIG = {
  profile: {
    siteName: 'morio.dev',
    handle: 'morio',
    jpName: 'もりを',
    bio: {
      ja: '東京拠点のソフトウェアエンジニア。気になったものを気ままに作っています。',
      en: 'Tokyo-based software engineer building curious things on the web.'
    }
  },
  labels: {
    ja: {
      language: '言語',
      city: '東京',
      pending: '公開準備中',
      worksTitle: '作ったもの',
      linksTitle: 'ほか'
    },
    en: {
      language: 'Language',
      city: 'Tokyo',
      pending: 'Coming Soon',
      worksTitle: 'Built',
      linksTitle: 'Elsewhere'
    }
  },
  works: [
    {
      id: 'puyo-ai-arena',
      title: 'Puyo AI Arena',
      url: null, // Set URL here when published
      accent: '#FF4733',
      badge: null, // Optional label shown after launch; pending label is automatic while url is null
      description: {
        ja: 'ぷよぷよAI同士のレート戦を自動で進行し、リアルタイム観戦や棋譜の再生ができる対戦アリーナ。',
        en: 'An automated rated arena for Puyo Puyo AIs with live match spectating and turn-by-turn kifu replays.'
      }
    },
    {
      id: 'nazoplan',
      title: 'nazoplan',
      url: null,
      // url: 'https://nazoplan.morio.dev',
      accent: '#2E4F86',
      badge: { ja: 'PWA', en: 'PWA' },
      description: {
        ja: '東京の謎解き公演をえらぶと、移動時間と空き枠からいちばんハシゴできる日とルートを自動計算するPWA。',
        en: 'A PWA that computes the best day and transit route to chain Tokyo mystery events from seat availability.'
      }
    }
  ],
  links: [
    {
      id: 'github',
      title: 'GitHub',
      handle: '@morioprog',
      url: 'https://github.com/morioprog'
    },
    {
      id: 'x',
      title: 'X',
      handle: '@morio_prog',
      url: 'https://x.com/morio_prog'
    },
    {
      id: 'linkedin',
      title: 'LinkedIn',
      handle: 'Shota Iwamoto',
      url: 'https://jp.linkedin.com/in/shota-iwamoto'
    },
    {
      id: 'blog',
      title: 'Blog',
      handle: 'blog.morio.dev',
      url: 'https://blog.morio.dev'
    }
  ]
};
