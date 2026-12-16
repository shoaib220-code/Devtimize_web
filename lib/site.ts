import global from '@/content/global.json';

export const SITE = {
  name: 'Devtimize',
  email: global.contact.email,
  phone: global.contact.phone,
  // Single WhatsApp number everywhere (decided by Shoaib): +923104745649
  whatsapp: '923104745649',
  social: global.contact.social,
};

export const waLink = (text = 'Hi Shoaib, I would like to talk about a project.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/projects' },
  { name: 'AI Receptionist', href: '/ai-receptionist' },
  { name: 'Home Services', href: '/home-service-marketing' },
  { name: 'SEO (UK)', href: '/seo-services-uk' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', href: '/about' },
];

export const INDUSTRIES = global.navbar.industriesDropdown as { name: string; href: string }[];
