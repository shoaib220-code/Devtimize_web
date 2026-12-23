import { canonicalUrl } from '@/lib/seo';

/** English and Arabic versions of the Kuwait SEO page. Both pages emit the same set. */
export const SEO_KUWAIT_LANGUAGES = {
  en: canonicalUrl('/seo-services-kuwait'),
  ar: canonicalUrl('/ar/seo-services-kuwait'),
  'x-default': canonicalUrl('/seo-services-kuwait'),
};
