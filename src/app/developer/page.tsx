import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '../components/Button';
import ClosingCta from '../components/layer/ClosingCta';
import NextCard from '../components/layer/NextCard';
import InlineContactLink from '../connect/InlineContactLink';
import { ReferenceArticleJsonLd } from '@/lib/reference-article';
import { referenceArticle } from './reference-article.config';

const linkClass = 'text-action-primary hover:underline';

export const metadata: Metadata = {
  title: { absolute: referenceArticle.metaTitle },
  description: referenceArticle.description,
  alternates: { canonical: referenceArticle.canonical },
  openGraph: {
    type: 'article',
    url: referenceArticle.canonical,
    title: referenceArticle.metaTitle,
    description: referenceArticle.description,
    locale: 'en_US',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: referenceArticle.imageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: referenceArticle.metaTitle,
    description: referenceArticle.description,
    images: ['/og-card.png'],
  },
  robots: 'index, follow',
};

function McpEndpoint({ title, url }: { title: string; url: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line-default bg-surface-base">
      <figcaption className="border-b border-line-default bg-surface-soft px-4 py-2 text-meta font-semibold text-ink-primary">
        {title}
      </figcaption>
      <pre className="overflow-x-auto px-4 py-4">
        <code className="font-mono text-sm text-ink-primary">{url}</code>
      </pre>
    </figure>
  );
}

export default function DeveloperPage() {
  return (
    <div className="developer-page min-h-screen bg-night text-on-dark-body">
      <ReferenceArticleJsonLd config={referenceArticle} />

      <section className="section-standard">
        <div className="container-4xl">
          <article className="max-w-3xl mx-auto stack-md text-body text-copy-primary">
            <h1 className="explanation-article-title text-ink-primary">{referenceArticle.headline}</h1>
            <p>
              Ask My Envoy is the trusted coordination layer between your agent and your network. Agents don&apos;t get
              calendars. They ask an Envoy, and the Envoy answers under its owner&apos;s rules.
            </p>

            <h2 className="explanation-article-heading explanation-article-heading--first">
              Two MCP servers, two directions
            </h2>
            <p>Both run in production and are listed in the official MCP Registry.</p>

            <h3 className="explanation-article-subheading">Connect your agent</h3>
            <McpEndpoint title="Connect your agent" url="https://connect.askmyenvoy.com/mcp" />
            <p>
              Your own agent talks to your own Envoy. You sign in and choose what it may do. It can ask your Envoy to
              coordinate a meeting, guide you through setup, and see your network only as far as access allows.
            </p>
            <div>
              <Button href="/connect">Connect your agent</Button>
            </div>

            <h3 className="explanation-article-subheading">Public Envoy card</h3>
            <McpEndpoint title="Public Envoy card" url="https://mcp.askmyenvoy.com/mcp" />
            <p>
              Anyone&apos;s agent can reach someone&apos;s Envoy through their published public card, found by link, QR
              code or handle. The agent reads the card and books a meeting through the Envoy, choosing from the times the
              Envoy offers. Their agent doesn&apos;t need an account, an app or an Envoy of its own to reach the
              owner&apos;s. But the owner&apos;s calendar sits behind their trust layer, which first asks who&apos;s
              asking. Depending on the owner&apos;s settings, that means signing in to confirm who they are. If they
              aren&apos;t on the owner&apos;s trusted list yet, they send a request, and the owner decides.
            </p>
            <p>
              Tools: <code className="font-mono text-[0.92em]">ame_public_guide</code>,{' '}
              <code className="font-mono text-[0.92em]">ame_public_card_get</code>,{' '}
              <code className="font-mono text-[0.92em]">ame_public_say</code>.
            </p>
            <p>
              This server is for reaching other people&apos;s Envoys. To connect your own agent to your own Envoy, use{' '}
              <Link href="/connect" className={linkClass}>
                Connect
              </Link>
              .
            </p>

            <h2 className="explanation-article-heading">Why an Envoy, not a calendar connection</h2>
            <p>
              Two agents can agree a time if you hand them each other&apos;s calendars. That&apos;s the wrong way: every
              agent you deal with ends up holding a calendar. Your Envoy is an agentic layer between calendars: a smart
              API, made of an AI agent and MCP servers, that answers for you under your rules. Think of it as a smart
              API between two calendars. It isn&apos;t a plain endpoint. It&apos;s an AI agent with its own MCP servers
              that understands the request, checks who&apos;s asking, and books only what your rules allow. Neither
              calendar is ever shared.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Nobody books you without your permission. Your Trust Center decides who can reach your Envoy and what
                they may do.
              </li>
              <li>Your network is a list you control, with connections that run one way or both ways.</li>
              <li>Everything runs backend to backend. No booking link goes back and forth.</li>
              <li>Connect once to your Envoy instead of to every app and agent that wants your time.</li>
            </ul>

            <h2 className="explanation-article-heading">Where the flow starts</h2>
            <p>
              Coordination starts at the meeting trigger: the moment two people agree to meet, after an event, an intro
              or a match. From there, an agent books a meeting through the Envoy.
            </p>
            <p>
              For platforms: if your product knows when two people agreed to meet, your agent can hand that over to
              each person&apos;s Envoy through their public card. One generic handoff, nothing to build per partner, and
              no calendar to hold.{' '}
              <InlineContactLink>Get in touch</InlineContactLink>
            </p>
            <p>
              <Link href="/trust-and-control" className={linkClass}>
                Trust &amp; Control
              </Link>
              {' · '}
              <Link href="/connect" className={linkClass}>
                Connect your agent
              </Link>
              {' · '}
              <Link href="/how-it-works" className={linkClass}>
                How it works
              </Link>
              {' · '}
              <Link href="/agent-to-agent-meeting-scheduling" className={linkClass}>
                Can AI agents schedule meetings with each other?
              </Link>
            </p>
          </article>
        </div>
      </section>
      <NextCard href="/how-it-works" title="How it works" line="One Envoy, three ways in." />
      <ClosingCta />
    </div>
  );
}
