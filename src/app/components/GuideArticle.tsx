import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import LoginButton from './LoginButton';
import { ArticleToc, ReadingMeta } from './layer/ArticleExtras';
import Container from './Container';
import {
  ReferenceArticleJsonLd,
  type ReferenceArticleConfig,
} from '@/lib/reference-article';

export type GuideArticleConfig = {
  headline: string;
  seoTitle: string;
  description: string;
  canonical: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  structuredData?: Record<string, unknown>;
};

const linkClass = 'text-action-primary underline hover:text-action-hover';

const secondaryByPath: Record<string, { href: string; label: string }> = {
  '/articles/agent-to-agent-meeting-scheduling': { href: '/envoy-card', label: 'Your Envoy card' },
  '/articles/how-can-an-ai-agent-book-a-meeting-with-you': { href: '/envoy-card', label: 'Your Envoy card' },
  '/articles/ai-agents-calendar-access': { href: '/connect', label: 'Connect your agent' },
  '/articles/chatgpt-google-calendar-safety': { href: '/connect', label: 'Connect your agent' },
  '/articles/google-calendar-mcp-for-scheduling': { href: '/connect', label: 'Connect your agent' },
  '/articles/can-chatgpt-schedule-meetings': { href: '/connect', label: 'Connect your agent' },
  '/articles/can-claude-send-calendar-invites': { href: '/connect', label: 'Connect your agent' },
  '/articles/what-is-an-mcp-connector': { href: '/connect', label: 'Connect your agent' },
};

function formatGuideDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function buildGuideArticleMetadata(config: GuideArticleConfig): Metadata {
  return {
    title: { absolute: config.seoTitle },
    description: config.description,
    alternates: { canonical: config.canonical },
    robots: 'index, follow',
    openGraph: {
      type: 'article',
      url: config.canonical,
      title: config.seoTitle,
      description: config.description,
      images: [
        {
          url: '/og-card.png',
          width: 1200,
          height: 630,
          alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy.",
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: config.seoTitle,
      description: config.description,
      images: ['/og-card.png'],
    },
  };
}

function toReferenceConfig(config: GuideArticleConfig): ReferenceArticleConfig {
  return {
    metaTitle: config.seoTitle,
    headline: config.headline,
    description: config.description,
    canonical: config.canonical,
    datePublished: config.datePublished,
    dateModified: config.dateModified,
    language: 'en',
    authorName: config.authorName,
  };
}

export function GuideArticle({
  config,
  children,
}: {
  config: GuideArticleConfig;
  children: ReactNode;
}) {
  const path = new URL(config.canonical).pathname;
  const secondary = secondaryByPath[path] ?? { href: '/how-it-works', label: 'How it works' };

  return (
    <div className="min-h-screen bg-white">
      {config.structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(config.structuredData) }}
        />
      ) : (
        <ReferenceArticleJsonLd config={toReferenceConfig(config)} />
      )}
      <section className="section-y bg-white">
        <Container>
          <p className="text-label text-copy-muted">
            <Link href="/articles" className="hover:text-ink-primary">Articles</Link>
            {' / '}
            <span>{config.headline}</span>
          </p>
          <h1 className="page-title mt-4 max-w-4xl text-ink-primary">{config.headline}</h1>
          <p className="mt-4 text-label text-copy-muted">
            <ReadingMeta
              targetId="guide-body"
              suffix={`Updated ${formatGuideDate(config.dateModified)}`}
            />
          </p>
        </Container>
      </section>
      <Container width="read" className="lg:!max-w-[1120px]">
        <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-12">
          <div className="lg:sticky lg:top-24">
            <ArticleToc targetId="guide-body" label="On this page" />
          </div>
          <article id="guide-body" className="article-prose min-w-0 text-body text-copy-primary">
            {children}
          </article>
        </div>
      </Container>
      <section className="section-y">
        <Container>
        <div className="card-dark grid items-center gap-6 md:grid-cols-[180px_1fr]">
          <p className="font-display text-body text-white">Your Envoy</p>
          <div>
            <p className="font-display text-card text-white">The agentic trust layer between calendars.</p>
            <p className="mt-2 text-on-dark-muted">Your Envoy is the agentic trust layer between calendars. Agents book through it, under your rules.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <LoginButton className="!h-10 !rounded-xl">Get my Envoy</LoginButton>
              <Link href={secondary.href} className="btn-secondary-dark text-label !h-10">{secondary.label}</Link>
            </div>
          </div>
        </div>
        </Container>
      </section>
    </div>
  );
}

export function GuideLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

export function GuideExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={linkClass}>
      {children}
    </a>
  );
}

export function GuideCode({ children }: { children: string }) {
  return (
    <code className="rounded bg-surface-base px-1 py-0.5 font-mono text-label">{children}</code>
  );
}

export function GuideSources({
  items,
  checked = 'December 3, 2026',
}: {
  items: Array<{ label: string; href: string }>;
  checked?: string;
}) {
  return (
    <>
      <h2 className="text-section">Sources</h2>
      <ul className="list-disc space-y-2 pl-5">
        {items.map((item) => (
          <li key={item.href}>
            <GuideExternalLink href={item.href}>{item.label}</GuideExternalLink>
          </li>
        ))}
      </ul>
      <p>Sources checked {checked}.</p>
    </>
  );
}
