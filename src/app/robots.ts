import { MetadataRoute } from 'next';
import { SITE } from '@/constants/site.constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow:     '/',
      disallow:  '/admin/',
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}