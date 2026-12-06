export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface CoreSkill {
  id: string;
  label: string;
  iconName:
    | 'pen-tool'
    | 'hexagon'
    | 'palette'
    | 'layers'
    | 'compass'
    | 'film'
    | 'sparkles'
    | 'code';
}

export interface SocialLink {
  id: 'instagram' | 'tiktok' | 'spotify' | 'pinterest';
  name: string;
  handle: string;
  url: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About Me', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'My Work', href: '#work' },
  { id: 'other-services', label: 'Other Skills', href: '#other-services' },
  { id: 'business-card', label: 'Business Card', href: '#business-card' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const DESKTOP_NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About Me', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'My Work', href: '#work' },
  { id: 'business-card', label: 'Business Card', href: '#business-card' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const CORE_SKILLS: CoreSkill[] = [
  { id: 'graphic-design', label: 'Graphic Design', iconName: 'pen-tool' },
  { id: 'logo-design', label: 'Logo Design', iconName: 'hexagon' },
  { id: 'brand-identity', label: 'Brand Identity', iconName: 'palette' },
  { id: 'photoshop', label: 'Adobe Photoshop', iconName: 'layers' },
  { id: 'illustrator', label: 'Adobe Illustrator', iconName: 'compass' },
  { id: 'video-editing', label: 'Video Editing', iconName: 'film' },
  { id: 'ai-content', label: 'AI Content Creation', iconName: 'sparkles' },
  { id: 'web-dev', label: 'Website Development', iconName: 'code' },
];

export const CONTACT_INFO = {
  name: 'Muhammad Safwan',
  title: 'Creative Digital Creator | Designer | AI Content Creator',
  location: 'Rahim Yar Khan, Pakistan',
  email: 'mesafwan18@gmail.com',
  availability: 'Open to creative collaborations, design inquiries, and digital projects.',
  tagline: 'Creative Ideas. Thoughtful Design. Digital Possibilities.',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@hola.chico.01',
    url: 'https://www.instagram.com/hola.chico.01/',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@hola.chico.01',
    url: 'https://www.tiktok.com/@hola.chico.01',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    handle: 'Spotify Profile',
    url: 'https://open.spotify.com/user/31cxwqmxodsqxjnowsju3rp3gnfy',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    handle: 'Pinterest Profile',
    url: 'https://pin.it/WaPFTFsVn',
  },
];
