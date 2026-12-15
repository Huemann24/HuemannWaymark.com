import type { FeatureItem, NavItem, PageMeta } from '../types';

export const organizationName = 'Huemannwaymark';
/** Public-facing brand styling (legal entity name remains organizationName). */
export const organizationBrandName = 'Huemann Waymark';
export const tagline = 'Building technology that moves humanity forward.';
export const heroHeadline = `${organizationBrandName} — ${tagline}`;
export const productName = 'Whibe';

/** Shown on product/marketing pages while the app is not publicly released. */
export const productAvailabilityStatus =
  'Whibe is currently in development and is not yet available on the App Store or Google Play.';

export const supportEmail = 'mannpatel@huemannwaymark.com';
export const supportPhone = '9824113337';

/** Primary public contact (footer, legal pages). */
export const contactEmail = supportEmail;
export const contactPhone = supportPhone;

export const businessAddressLines = [
  'Plot No. 272/3, Opp. Ganesh Meridian, Near New Gujarat High Court,',
  'Chanakyapuri Road, Sola Bridge, Sola, Ahmedabad, Gujarat 380060',
] as const;

export const businessAddress = businessAddressLines.join(' ');

export const homePillars = [
  {
    title: 'Software with intent',
    description:
      'We build focused digital products designed for clarity, reliability, and long-term maintainability.',
  },
  {
    title: 'Communication first',
    description:
      'Whibe centers on messaging, calling, and community spaces that support how people connect day to day.',
  },
  {
    title: 'Privacy in focus',
    description:
      'We approach features and policies thoughtfully, with user control and transparency as guiding principles.',
  },
] as const;

/** Replace with your production URL before publishing. */
export const siteUrl = 'https://[YOUR-DOMAIN]';

export const primaryNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Product', path: '/whibe' },
  { label: 'Contact', path: '/contact' },
];

export const footerNav: NavItem[] = [...primaryNav];

export const pageMeta: Record<string, PageMeta> = {
  home: {
    title: `${organizationBrandName} — ${tagline}`,
    description:
      `${organizationBrandName} is a software and technology organization. ${tagline} We build Whibe, a mobile application for communication and community.`,
    path: '/',
  },
  about: {
    title: 'About Us — Huemannwaymark',
    description:
      'Learn about Huemannwaymark, our mission, and our focus on useful digital products including the Whibe mobile app.',
    path: '/about',
  },
  product: {
    title: 'Whibe — Mobile Communication App',
    description:
      'Whibe is Huemannwaymark’s mobile application for messaging, voice and video calling, groups, and privacy-minded communication.',
    path: '/whibe',
  },
  contact: {
    title: 'Contact — Huemannwaymark',
    description: 'Contact Huemannwaymark for general inquiries, partnerships, and support-related questions.',
    path: '/contact',
  },
};

export const whibeFeatures: FeatureItem[] = [
  {
    icon: 'message',
    title: 'Messaging & communication',
    description:
      'Whibe is designed to support direct and group messaging so people can stay connected through text-based conversations.',
  },
  {
    icon: 'phone',
    title: 'Voice and video calling',
    description:
      'Whibe includes capabilities for real-time voice and video communication. Availability and supported features may vary by platform and release.',
  },
  {
    icon: 'users',
    title: 'Communities and group conversations',
    description:
      'Organize discussions in groups and community-oriented spaces to coordinate with teams, friends, or interest-based communities.',
  },
  {
    icon: 'shield',
    title: 'Privacy-focused features',
    description:
      'Whibe is being developed with user privacy in mind. Specific privacy controls, retention, and security measures will be documented in our app and policies as they are finalized.',
  },
];