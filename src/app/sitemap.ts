import type { MetadataRoute } from 'next';
import { referenceArticleSitemapEntries } from '@/lib/reference-article';
import { isSearchIndexingDisabled } from '@/lib/search-indexing';
import { referenceArticle as bookingLinksAndMeetingCoordinationArticle } from './booking-links-and-meeting-coordination/reference-article.config';
import { referenceArticle as developerArticle } from './developer/reference-article.config';
import { referenceArticle as costOfMeetingCoordinationArticle } from './cost-of-meeting-coordination/reference-article.config';
import { referenceArticle as meetingCoordinationArticle } from './meeting-coordination/reference-article.config';
import { referenceArticle as coordinationReunionsArticle } from './fr/coordination-reunions/reference-article.config';
import { referenceArticle as coutCoordinationReunionsArticle } from './fr/cout-coordination-reunions/reference-article.config';

const BASE_URL = 'https://askmyenvoy.com';

const referenceArticlePages = referenceArticleSitemapEntries([
  meetingCoordinationArticle,
  costOfMeetingCoordinationArticle,
  bookingLinksAndMeetingCoordinationArticle,
  developerArticle,
  coordinationReunionsArticle,
  coutCoordinationReunionsArticle,
]);

const staticPages: Array<{ path: string; lastModified: string }> = [
  { path: '/', lastModified: '2026-12-06' },
  { path: '/connect', lastModified: '2026-12-06' },
  { path: '/envoy-card', lastModified: '2026-12-17' },
  { path: '/how-it-works', lastModified: '2026-09-03' },
  { path: '/trust-and-control', lastModified: '2026-09-03' },
  { path: '/pricing', lastModified: '2026-12-06' },
  { path: '/getting-started', lastModified: '2026-09-03' },
  { path: '/about', lastModified: '2026-09-03' },
  { path: '/guides', lastModified: '2026-12-16' },
  { path: '/milestones', lastModified: '2026-12-06' },
  { path: '/privacy', lastModified: '2026-08-30' },
  { path: '/terms', lastModified: '2026-10-19' },
];

const guideArticles: Array<{ path: string; lastModified: string }> = [
  { path: '/ai-agents-calendar-access', lastModified: '2026-12-06' },
  { path: '/can-chatgpt-schedule-meetings', lastModified: '2026-12-06' },
  { path: '/chatgpt-google-calendar-safety', lastModified: '2026-12-06' },
  { path: '/google-calendar-mcp-for-scheduling', lastModified: '2026-12-06' },
  { path: '/can-claude-send-calendar-invites', lastModified: '2026-12-16' },
  { path: '/agent-to-agent-meeting-scheduling', lastModified: '2026-12-16' },
  { path: '/how-can-an-ai-agent-book-a-meeting-with-you', lastModified: '2026-12-16' },
];

const pages = [
  ...staticPages.slice(0, 8),
  ...guideArticles,
  ...referenceArticlePages,
  ...staticPages.slice(8),
];

export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  if (isSearchIndexingDisabled()) {
    return [];
  }

  return pages.map(({ path, lastModified }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(lastModified),
  }));
}
