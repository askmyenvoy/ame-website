import { explanationPages } from '@/lib/explanation-pages';
import type { ReferenceArticleConfig } from '@/lib/reference-article';

export const referenceArticle = {
  metaTitle: 'Ask My Envoy for developers and AI agents',
  headline: 'Built for agents',
  description:
    "Two production MCP servers. Connect your own agent to your Envoy, or let any agent ask someone's Envoy for a meeting through their public card.",
  canonical: explanationPages.developer.en.url,
  datePublished: '2026-09-26',
  dateModified: '2026-12-16',
  language: 'en',
  imageAlt:
    "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy.",
} satisfies ReferenceArticleConfig;
