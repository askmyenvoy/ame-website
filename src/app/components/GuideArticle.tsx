import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Button from './Button';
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
};

const linkClass = 'text-action-primary hover:underline';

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
  return (
    <div className="min-h-screen bg-surface-soft">
      <ReferenceArticleJsonLd config={toReferenceConfig(config)} />
      <section className="section-standard bg-surface-soft">
        <div className="container-4xl">
          <article className="mx-auto max-w-[640px] stack-md text-body text-copy-primary">
            <p>
              <Link href="/guides" className="text-meta text-copy-muted hover:text-ink-primary hover:underline">
                ← Guides
              </Link>
            </p>
            <h1 className="explanation-article-title text-ink-primary">{config.headline}</h1>
            <p className="text-meta text-copy-primary">
              Published {formatGuideDate(config.datePublished)} · Updated {formatGuideDate(config.dateModified)}
            </p>
            {children}
            <div className="flex flex-col items-start gap-4 pt-4">
              <Button href="/connect">Connect your agent</Button>
              <Link href="/trust-and-control" className={`text-base font-semibold ${linkClass}`}>
                How access works
              </Link>
            </div>
          </article>
        </div>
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
    <code className="rounded bg-surface-base px-1 py-0.5 font-mono text-[0.92em]">{children}</code>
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
      <h2 className="explanation-article-heading">Sources</h2>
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
