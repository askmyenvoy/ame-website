import type { MetadataRoute } from 'next';
import { referenceArticleSitemapEntries } from '@/lib/reference-article';
import { isSearchIndexingDisabled } from '@/lib/search-indexing';
import { referenceArticle as bookingLinksAndMeetingCoordinationArticle } from './articles/booking-links-and-meeting-coordination/reference-article.config';
import { referenceArticle as developerArticle } from './builders/reference-article.config';
import { referenceArticle as costOfMeetingCoordinationArticle } from './articles/cost-of-meeting-coordination/reference-article.config';
import { referenceArticle as meetingCoordinationArticle } from './articles/meeting-coordination/reference-article.config';
const BASE_URL = 'https://askmyenvoy.com';

const referenceArticlePages = referenceArticleSitemapEntries([
  meetingCoordinationArticle,
  costOfMeetingCoordinationArticle,
  bookingLinksAndMeetingCoordinationArticle,
  developerArticle,
]);

const staticPages: Array<{ path: string; lastModified: string }> = [
  { path: '/', lastModified: '2026-12-22' },
  { path: '/connect', lastModified: '2026-12-29' },
  { path: '/envoy-card', lastModified: '2026-12-17' },
  { path: '/networking-card', lastModified: '2026-12-22' },
  { path: '/how-it-works', lastModified: '2026-09-03' },
  { path: '/trust-center', lastModified: '2026-12-19' },
  { path: '/pricing', lastModified: '2026-12-06' },
  { path: '/getting-started', lastModified: '2026-12-22' },
  { path: '/about', lastModified: '2026-12-22' },
  { path: '/articles', lastModified: '2026-12-29' },
  { path: '/milestones', lastModified: '2026-12-06' },
  { path: '/privacy', lastModified: '2026-08-30' },
  { path: '/terms', lastModified: '2026-10-19' },
];

const guideArticles: Array<{ path: string; lastModified: string }> = [
  { path: '/articles/ai-agents-calendar-access', lastModified: '2026-12-29' },
  { path: '/articles/can-chatgpt-schedule-meetings', lastModified: '2026-12-29' },
  { path: '/articles/chatgpt-google-calendar-safety', lastModified: '2026-12-29' },
  { path: '/articles/google-calendar-mcp-for-scheduling', lastModified: '2026-12-29' },
  { path: '/articles/can-claude-send-calendar-invites', lastModified: '2026-12-29' },
  { path: '/articles/what-is-an-mcp-connector', lastModified: '2026-12-29' },
  { path: '/articles/agent-to-agent-meeting-scheduling', lastModified: '2026-12-27' },
  { path: '/articles/how-can-an-ai-agent-book-a-meeting-with-you', lastModified: '2026-12-29' },
];

const pages = [
  ...staticPages.slice(0, 9),
  ...guideArticles,
  ...referenceArticlePages,
  ...staticPages.slice(9),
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
