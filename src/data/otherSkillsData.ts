import { ToolIconKey } from '../components/ToolBrandIcon';

export interface OtherSkillTool {
  id: string;
  name: string;
  url: string;
  iconKey: ToolIconKey;
}

export type OtherSkillIconType =
  | 'brand-identity'
  | 'logo-design'
  | 'social-media-design'
  | 'poster-design'
  | 'wedding-invitation'
  | 'ai-content'
  | 'ai-video'
  | 'storytelling'
  | 'creative-direction'
  | 'visual-communication'
  | 'presentation-design'
  | 'document-formatting'
  | 'basic-computer'
  | 'digital-research'
  | 'problem-solving';

export interface OtherSkillDetail {
  id: string;
  title: string;
  description: string;
  icon: OtherSkillIconType;
  statusLabel?: string;
  tools: OtherSkillTool[];
}

export const OTHER_SKILLS_LIST: OtherSkillDetail[] = [
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description:
      'Developing cohesive visual identities including colour systems, typography pairings, and consistent brand presentation.',
    icon: 'brand-identity',
    statusLabel: 'USING',
    tools: [
      {
        id: 'bi-illustrator',
        name: 'Adobe Illustrator',
        url: 'https://www.adobe.com/products/illustrator.html',
        iconKey: 'illustrator',
      },
      {
        id: 'bi-photoshop',
        name: 'Adobe Photoshop',
        url: 'https://www.adobe.com/products/photoshop.html',
        iconKey: 'photoshop',
      },
      {
        id: 'bi-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'logo-design',
    title: 'Logo Design',
    description:
      'Crafting clean, recognizable marks, wordmarks, and geometric emblems tailored for modern businesses and creators.',
    icon: 'logo-design',
    statusLabel: 'USING',
    tools: [
      {
        id: 'ld-illustrator',
        name: 'Adobe Illustrator',
        url: 'https://www.adobe.com/products/illustrator.html',
        iconKey: 'illustrator',
      },
      {
        id: 'ld-photoshop',
        name: 'Adobe Photoshop',
        url: 'https://www.adobe.com/products/photoshop.html',
        iconKey: 'photoshop',
      },
      {
        id: 'ld-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'social-media-design',
    title: 'Social Media Design',
    description:
      'Designing engaging posts, stories, banners, and cohesive visual templates formatted for major social platforms.',
    icon: 'social-media-design',
    statusLabel: 'USING',
    tools: [
      {
        id: 'smd-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
      {
        id: 'smd-photoshop',
        name: 'Adobe Photoshop',
        url: 'https://www.adobe.com/products/photoshop.html',
        iconKey: 'photoshop',
      },
      {
        id: 'smd-instagram',
        name: 'Instagram',
        url: 'https://www.instagram.com/',
        iconKey: 'instagram',
      },
    ],
  },
  {
    id: 'poster-design',
    title: 'Poster Design',
    description:
      'Creating balanced, high-impact posters and print layouts with clear hierarchy and refined visual composition.',
    icon: 'poster-design',
    statusLabel: 'USING',
    tools: [
      {
        id: 'pd-photoshop',
        name: 'Adobe Photoshop',
        url: 'https://www.adobe.com/products/photoshop.html',
        iconKey: 'photoshop',
      },
      {
        id: 'pd-illustrator',
        name: 'Adobe Illustrator',
        url: 'https://www.adobe.com/products/illustrator.html',
        iconKey: 'illustrator',
      },
      {
        id: 'pd-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'wedding-invitation-design',
    title: 'Wedding Invitation Design',
    description:
      'Designing classic, refined wedding invitation cards and digital event announcements with elegant typography.',
    icon: 'wedding-invitation',
    statusLabel: 'PRACTICING',
    tools: [
      {
        id: 'wid-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
      {
        id: 'wid-illustrator',
        name: 'Adobe Illustrator',
        url: 'https://www.adobe.com/products/illustrator.html',
        iconKey: 'illustrator',
      },
      {
        id: 'wid-photoshop',
        name: 'Adobe Photoshop',
        url: 'https://www.adobe.com/products/photoshop.html',
        iconKey: 'photoshop',
      },
    ],
  },
  {
    id: 'ai-content-creation',
    title: 'AI Content Creation',
    description:
      'Exploring AI-assisted imagery, creative prompts, and visual ideation workflows for modern digital projects.',
    icon: 'ai-content',
    statusLabel: 'EXPLORING',
    tools: [
      {
        id: 'aicc-gemini',
        name: 'Google Gemini',
        url: 'https://gemini.google.com/',
        iconKey: 'gemini',
      },
      {
        id: 'aicc-chatgpt',
        name: 'ChatGPT',
        url: 'https://chatgpt.com/',
        iconKey: 'chatgpt',
      },
      {
        id: 'aicc-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'ai-video-creation',
    title: 'AI Video Creation',
    description:
      'Experimenting with AI-supported video concepts, visual storytelling clips, and short-form motion workflows.',
    icon: 'ai-video',
    statusLabel: 'CURRENTLY LEARNING',
    tools: [
      {
        id: 'aivc-capcut',
        name: 'CapCut',
        url: 'https://www.capcut.com/',
        iconKey: 'capcut',
      },
      {
        id: 'aivc-gemini',
        name: 'Google Gemini',
        url: 'https://gemini.google.com/',
        iconKey: 'gemini',
      },
      {
        id: 'aivc-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'storytelling',
    title: 'Storytelling',
    description:
      'Structuring clear visual and written narratives that help brands, videos, and digital concepts connect naturally.',
    icon: 'storytelling',
    statusLabel: 'PRACTICING',
    tools: [
      {
        id: 'st-docs',
        name: 'Google Docs',
        url: 'https://docs.google.com/',
        iconKey: 'google-docs',
      },
      {
        id: 'st-notion',
        name: 'Notion',
        url: 'https://www.notion.so/',
        iconKey: 'notion',
      },
      {
        id: 'st-word',
        name: 'Microsoft Word',
        url: 'https://www.microsoft.com/en-us/microsoft-365/word',
        iconKey: 'word',
      },
    ],
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    description:
      'Guiding mood, colour discipline, typography, and visual consistency across multi-asset creative projects.',
    icon: 'creative-direction',
    statusLabel: 'EXPLORING',
    tools: [
      {
        id: 'cd-pinterest',
        name: 'Pinterest',
        url: 'https://www.pinterest.com/',
        iconKey: 'pinterest',
      },
      {
        id: 'cd-figma',
        name: 'Figma',
        url: 'https://www.figma.com/',
        iconKey: 'figma',
      },
      {
        id: 'cd-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'visual-communication',
    title: 'Visual Communication',
    description:
      'Translating ideas and information into clear, legible layouts and purposeful graphics.',
    icon: 'visual-communication',
    statusLabel: 'PRACTICING',
    tools: [
      {
        id: 'vc-illustrator',
        name: 'Adobe Illustrator',
        url: 'https://www.adobe.com/products/illustrator.html',
        iconKey: 'illustrator',
      },
      {
        id: 'vc-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
      {
        id: 'vc-slides',
        name: 'Google Slides',
        url: 'https://workspace.google.com/products/slides/',
        iconKey: 'google-slides',
      },
    ],
  },
  {
    id: 'presentation-design',
    title: 'Presentation Design',
    description:
      'Building clean, structured slide decks with readable typography, balanced spacing, and visual clarity.',
    icon: 'presentation-design',
    statusLabel: 'USING',
    tools: [
      {
        id: 'prd-powerpoint',
        name: 'Microsoft PowerPoint',
        url: 'https://www.microsoft.com/en-us/microsoft-365/powerpoint',
        iconKey: 'powerpoint',
      },
      {
        id: 'prd-slides',
        name: 'Google Slides',
        url: 'https://workspace.google.com/products/slides/',
        iconKey: 'google-slides',
      },
      {
        id: 'prd-canva',
        name: 'Canva',
        url: 'https://www.canva.com/',
        iconKey: 'canva',
      },
    ],
  },
  {
    id: 'document-formatting',
    title: 'Document Formatting',
    description:
      'Organizing reports, proposals, and written files with neat typography, consistent styles, and clean page structure.',
    icon: 'document-formatting',
    statusLabel: 'USING',
    tools: [
      {
        id: 'df-word',
        name: 'Microsoft Word',
        url: 'https://www.microsoft.com/en-us/microsoft-365/word',
        iconKey: 'word',
      },
      {
        id: 'df-docs',
        name: 'Google Docs',
        url: 'https://docs.google.com/',
        iconKey: 'google-docs',
      },
      {
        id: 'df-drive',
        name: 'Google Drive',
        url: 'https://workspace.google.com/products/drive/',
        iconKey: 'google-drive',
      },
    ],
  },
  {
    id: 'basic-computer-skills',
    title: 'Basic Computer Skills',
    description:
      'Comfortable day-to-day digital workflow including file organization, cloud storage, office software, and email communication.',
    icon: 'basic-computer',
    statusLabel: 'USING',
    tools: [
      {
        id: 'bcs-word',
        name: 'Microsoft Word',
        url: 'https://www.microsoft.com/en-us/microsoft-365/word',
        iconKey: 'word',
      },
      {
        id: 'bcs-excel',
        name: 'Microsoft Excel',
        url: 'https://www.microsoft.com/en-us/microsoft-365/excel',
        iconKey: 'excel',
      },
      {
        id: 'bcs-drive',
        name: 'Google Drive',
        url: 'https://workspace.google.com/products/drive/',
        iconKey: 'google-drive',
      },
      {
        id: 'bcs-gmail',
        name: 'Gmail',
        url: 'https://mail.google.com/',
        iconKey: 'gmail',
      },
    ],
  },
  {
    id: 'digital-research',
    title: 'Digital Research',
    description:
      'Gathering reliable references, gathering market inspiration, and organizing findings neatly for creative and digital tasks.',
    icon: 'digital-research',
    statusLabel: 'USING',
    tools: [
      {
        id: 'dr-google',
        name: 'Google',
        url: 'https://www.google.com/',
        iconKey: 'google',
      },
      {
        id: 'dr-docs',
        name: 'Google Docs',
        url: 'https://docs.google.com/',
        iconKey: 'google-docs',
      },
      {
        id: 'dr-notion',
        name: 'Notion',
        url: 'https://www.notion.so/',
        iconKey: 'notion',
      },
    ],
  },
  {
    id: 'creative-problem-solving',
    title: 'Creative Problem Solving',
    description:
      'Approaching visual, layout, and digital workflow challenges thoughtfully to find practical and clear solutions.',
    icon: 'problem-solving',
    statusLabel: 'LEARNING & EXPLORING',
    tools: [
      {
        id: 'cps-trello',
        name: 'Trello',
        url: 'https://trello.com/',
        iconKey: 'trello',
      },
      {
        id: 'cps-notion',
        name: 'Notion',
        url: 'https://www.notion.so/',
        iconKey: 'notion',
      },
      {
        id: 'cps-figma',
        name: 'Figma',
        url: 'https://www.figma.com/',
        iconKey: 'figma',
      },
    ],
  },
];
