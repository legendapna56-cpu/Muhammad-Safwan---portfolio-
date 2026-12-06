export interface ToolItem {
  id: string;
  name: string;
  url: string;
  iconKey:
    | 'photoshop'
    | 'illustrator'
    | 'canva'
    | 'html'
    | 'css'
    | 'javascript'
    | 'vscode'
    | 'android-studio'
    | 'flutter'
    | 'google-ads'
    | 'google-analytics'
    | 'keyword-planner'
    | 'tag-manager'
    | 'meta-suite'
    | 'instagram'
    | 'facebook'
    | 'tiktok'
    | 'capcut'
    | 'premiere-pro'
    | 'excel'
    | 'word'
    | 'google-sheets'
    | 'google-drive'
    | 'fiverr'
    | 'upwork'
    | 'gmail'
    | 'trello';
}

export type ServiceIconType =
  | 'graphic-design'
  | 'web-dev'
  | 'app-dev'
  | 'google-ads'
  | 'social-media'
  | 'video-editing'
  | 'data-management'
  | 'freelancing';

export interface MainServiceDetail {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconType;
  statusLabel?: string;
  extraNote?: string;
  showStillLearningBanner?: boolean;
  showWatchMyVideos?: boolean;
  tools: ToolItem[];
}

export const STILL_LEARNING_BANNER = {
  heading: 'STILL LEARNING TO BECOME PRO',
  body: "I'm continuously learning, practicing, exploring new tools, and improving my skills every day.",
};

export const WATCH_VIDEOS_LINKS = [
  {
    id: 'watch-instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/hola.chico.01/',
    iconKey: 'instagram' as const,
  },
  {
    id: 'watch-tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@hola.chico.01',
    iconKey: 'tiktok' as const,
  },
];

export const MAIN_SERVICES: MainServiceDetail[] = [
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    description: 'Creative visual designs, branding, and professional graphics.',
    icon: 'graphic-design',
    statusLabel: 'USING',
    tools: [
      {
        id: 'photoshop',
        name: 'Adobe Photoshop',
        url: 'https://www.adobe.com/products/photoshop.html',
        iconKey: 'photoshop',
      },
      {
        id: 'illustrator',
        name: 'Adobe Illustrator',
        url: 'https://www.adobe.com/products/illustrator.html',
        iconKey: 'illustrator',
      },
      {
        id: 'canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description:
      'Learning and exploring modern website development, responsive layouts, and front-end technologies.',
    icon: 'web-dev',
    statusLabel: 'CURRENTLY LEARNING',
    extraNote:
      "I'm learning web development and exploring new technologies. There is still a lot to learn, and I'm working toward becoming a skilled web developer.",
    showStillLearningBanner: true,
    tools: [
      {
        id: 'html',
        name: 'HTML',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
        iconKey: 'html',
      },
      {
        id: 'css',
        name: 'CSS',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
        iconKey: 'css',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        iconKey: 'javascript',
      },
      {
        id: 'vscode',
        name: 'Visual Studio Code',
        url: 'https://code.visualstudio.com/',
        iconKey: 'vscode',
      },
    ],
  },
  {
    id: 'app-development',
    title: 'App Development',
    description:
      'Exploring mobile application development and learning how modern apps are created.',
    icon: 'app-dev',
    statusLabel: 'CURRENTLY LEARNING',
    showStillLearningBanner: true,
    tools: [
      {
        id: 'android-studio',
        name: 'Android Studio',
        url: 'https://developer.android.com/studio',
        iconKey: 'android-studio',
      },
      {
        id: 'flutter',
        name: 'Flutter',
        url: 'https://flutter.dev/',
        iconKey: 'flutter',
      },
      {
        id: 'vscode-app',
        name: 'Visual Studio Code',
        url: 'https://code.visualstudio.com/',
        iconKey: 'vscode',
      },
    ],
  },
  {
    id: 'google-ads-marketing',
    title: 'Google Ads & Digital Marketing',
    description:
      'Learning digital advertising, online promotion, analytics, and marketing tools.',
    icon: 'google-ads',
    statusLabel: 'CURRENTLY LEARNING',
    showStillLearningBanner: true,
    tools: [
      {
        id: 'google-ads',
        name: 'Google Ads',
        url: 'https://ads.google.com/',
        iconKey: 'google-ads',
      },
      {
        id: 'google-analytics',
        name: 'Google Analytics',
        url: 'https://analytics.google.com/',
        iconKey: 'google-analytics',
      },
      {
        id: 'keyword-planner',
        name: 'Google Keyword Planner',
        url: 'https://ads.google.com/home/tools/keyword-planner/',
        iconKey: 'keyword-planner',
      },
      {
        id: 'tag-manager',
        name: 'Google Tag Manager',
        url: 'https://tagmanager.google.com/',
        iconKey: 'tag-manager',
      },
    ],
  },
  {
    id: 'social-media-management',
    title: 'Social Media Account Management',
    description:
      'Managing social media presence, organizing content, and exploring digital audience engagement.',
    icon: 'social-media',
    statusLabel: 'EXPLORING',
    tools: [
      {
        id: 'meta-suite',
        name: 'Meta Business Suite',
        url: 'https://business.facebook.com/',
        iconKey: 'meta-suite',
      },
      {
        id: 'instagram',
        name: 'Instagram',
        url: 'https://www.instagram.com/',
        iconKey: 'instagram',
      },
      {
        id: 'facebook',
        name: 'Facebook',
        url: 'https://www.facebook.com/',
        iconKey: 'facebook',
      },
      {
        id: 'tiktok',
        name: 'TikTok',
        url: 'https://www.tiktok.com/',
        iconKey: 'tiktok',
      },
      {
        id: 'canva-sm',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description:
      'Editing videos, creating engaging visual content, and working on creative video projects.',
    icon: 'video-editing',
    statusLabel: 'PRACTICING',
    showWatchMyVideos: true,
    tools: [
      {
        id: 'capcut',
        name: 'CapCut',
        url: 'https://www.capcut.com/',
        iconKey: 'capcut',
      },
      {
        id: 'premiere-pro',
        name: 'Adobe Premiere Pro',
        url: 'https://www.adobe.com/products/premiere.html',
        iconKey: 'premiere-pro',
      },
      {
        id: 'canva-video',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'data-management',
    title: 'Data Management',
    description:
      'Organizing information, working with documents, spreadsheets, and digital files.',
    icon: 'data-management',
    statusLabel: 'USING',
    tools: [
      {
        id: 'excel',
        name: 'Microsoft Excel',
        url: 'https://www.microsoft.com/en-us/microsoft-365/excel',
        iconKey: 'excel',
      },
      {
        id: 'word',
        name: 'Microsoft Word',
        url: 'https://www.microsoft.com/en-us/microsoft-365/word',
        iconKey: 'word',
      },
      {
        id: 'google-sheets',
        name: 'Google Sheets',
        url: 'https://workspace.google.com/products/sheets/',
        iconKey: 'google-sheets',
      },
      {
        id: 'google-drive',
        name: 'Google Drive',
        url: 'https://workspace.google.com/products/drive/',
        iconKey: 'google-drive',
      },
    ],
  },
  {
    id: 'freelancing-virtual',
    title: 'Freelancing & Virtual Online Services',
    description:
      'Exploring online freelance platforms and digital services while continuously developing professional skills.',
    icon: 'freelancing',
    statusLabel: 'LEARNING & EXPLORING',
    showStillLearningBanner: true,
    tools: [
      {
        id: 'fiverr',
        name: 'Fiverr',
        url: 'https://www.fiverr.com/',
        iconKey: 'fiverr',
      },
      {
        id: 'upwork',
        name: 'Upwork',
        url: 'https://www.upwork.com/',
        iconKey: 'upwork',
      },
      {
        id: 'gmail',
        name: 'Gmail',
        url: 'https://mail.google.com/',
        iconKey: 'gmail',
      },
      {
        id: 'google-drive-fl',
        name: 'Google Drive',
        url: 'https://workspace.google.com/products/drive/',
        iconKey: 'google-drive',
      },
      {
        id: 'trello',
        name: 'Trello',
        url: 'https://trello.com/',
        iconKey: 'trello',
      },
    ],
  },
];
