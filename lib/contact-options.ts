/** Project types offered on the contact form. The slug is what CTAs pass as /contact?service=<slug>. */
export const CONTACT_SERVICES = [
  { slug: 'ai-receptionist', label: 'AI Receptionist' },
  { slug: 'website', label: 'Website' },
  { slug: 'seo', label: 'SEO / Google Business Profile' },
  { slug: 'website-seo', label: 'Website + SEO package' },
  { slug: 'automation', label: 'Automation / Chatbot' },
  { slug: 'app', label: 'App or custom software' },
  { slug: 'other', label: 'Other' },
] as const;

export type ContactServiceSlug = (typeof CONTACT_SERVICES)[number]['slug'];

export const contactHref = (slug: ContactServiceSlug) => `/contact?service=${slug}`;

/** Returns the form label for a known slug only; anything else is ignored. */
export const contactLabelFor = (slug: string | null) => CONTACT_SERVICES.find((s) => s.slug === slug)?.label;

/** Which option a landing page's buttons should preselect. */
export function serviceForLandingPage(slug: string): ContactServiceSlug {
  if (slug.startsWith('ai-receptionist')) return 'ai-receptionist';
  if (slug.startsWith('seo')) return 'seo';
  if (slug.startsWith('web-development')) return 'website';
  if (slug.startsWith('ai-automation')) return 'automation';
  return 'website-seo';
}

/** Which option a /services/<slug> page should preselect. */
export const SERVICE_PAGE_CONTACT: Record<string, ContactServiceSlug> = {
  'web-development': 'website',
  'mobile-desktop': 'app',
  'ai-automation': 'automation',
  'apis-integrations': 'app',
  'cloud-devops': 'app',
  maintenance: 'website',
};
