import type { MetadataRoute } from 'next';
import { isSearchIndexingDisabled } from '@/lib/search-indexing';

// Read at request time so one image can serve staging, preprod, and production.
export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  if (isSearchIndexingDisabled()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://askmyenvoy.com/sitemap.xml',
  };
}
