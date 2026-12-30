import type { Metadata } from 'next';
import Link from 'next/link';
import { referenceArticle as bookingLinksArticle } from './booking-links-and-meeting-coordination/reference-article.config';
import { referenceArticle as costArticle } from './cost-of-meeting-coordination/reference-article.config';
import { referenceArticle as meetingArticle } from './meeting-coordination/reference-article.config';
import Container from '../components/Container';

export const metadata: Metadata = {
  title: 'Articles',
  description:
    "Plain answers about AI agents and calendars: what's safe to connect, what an agent can schedule, and how to coordinate meetings without sharing your calendar.",
  alternates: {
    canonical: 'https://askmyenvoy.com/articles',
  },
  openGraph: {
    title: 'Articles | Ask My Envoy',
    description:
      "Plain answers about AI agents and calendars: what's safe to connect, what an agent can schedule, and how to coordinate meetings without sharing your calendar.",
    url: 'https://askmyenvoy.com/articles',
    type: 'website',
    siteName: 'Ask My Envoy',
    locale: 'en_US',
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
    title: 'Articles | Ask My Envoy',
    description:
      "Plain answers about AI agents and calendars: what's safe to connect, what an agent can schedule, and how to coordinate meetings without sharing your calendar.",
    images: ['/og-card.png'],
  },
  robots: 'index, follow',
};

function firstSentence(text: string): string {
  const match = text.match(/^.*?[.!?](?:\s|$)/);
  return (match ? match[0] : text).trim();
}

const englishGuides = [
  {
    href: '/articles/ai-agents-calendar-access',
    title: 'Do you have to give every AI agent your calendar?',
    summary: 'Why you can connect your calendar once and let your agent ask your Envoy.',
  },
  {
    href: '/articles/can-chatgpt-schedule-meetings',
    title: 'Can ChatGPT schedule meetings with other people?',
    summary: 'What works for your own calendar, and what agreeing a time with others takes.',
  },
  {
    href: '/articles/chatgpt-google-calendar-safety',
    title: 'Is it safe to connect ChatGPT to Google Calendar?',
    summary: 'What it can read, what write access risks, and when to skip it.',
  },
  {
    href: '/articles/google-calendar-mcp-for-scheduling',
    title: "Google Calendar MCP for scheduling: what it does and what it doesn't",
    summary: "Why calendar access alone doesn't coordinate a meeting with other people.",
  },
  {
    href: '/articles/can-claude-send-calendar-invites',
    title: 'Can Claude send calendar invites?',
    summary: 'What works for your own calendar, and what agreeing a time with others takes.',
  },
  {
    href: '/articles/what-is-an-mcp-connector',
    title: 'What is an MCP connector, and how do you add one?',
    summary: 'Why a connector address is meant for your AI agent, how connectors work, and how to add one.',
  },
  {
    href: '/articles/agent-to-agent-meeting-scheduling',
    title: 'Can AI agents schedule meetings with each other?',
    summary:
      'Yes, if they trade calendars. The better way is an Envoy between the two calendars.',
  },
  {
    href: '/articles/how-can-an-ai-agent-book-a-meeting-with-you',
    title: "How can someone's AI agent book a meeting with you?",
    summary:
      "How someone else's agent can book a meeting with you through your public Envoy card, under your rules and without seeing your calendar.",
  },
  {
    href: '/articles/meeting-coordination',
    title: meetingArticle.headline,
    summary:
      'Meeting coordination is the workflow that turns the intention to meet into a confirmed meeting.',
  },
  {
    href: '/articles/cost-of-meeting-coordination',
    title: costArticle.headline,
    summary: firstSentence(costArticle.description),
  },
  {
    href: '/articles/booking-links-and-meeting-coordination',
    title: bookingLinksArticle.headline,
    summary: firstSentence(bookingLinksArticle.description),
  },
];

export default function GuidesPage() {
  return (
    <div className="min-h-screen">
      <section className="section-y bg-white">
        <Container>
          <h1 className="page-title mb-10 text-center text-ink-primary">Articles</h1>
          <div className="grid gap-6 md:grid-cols-2">
            {englishGuides.slice(6, 8).map((guide) => (
              <Link key={guide.href} href={guide.href} className="card-light block">
                <h2 className="font-display text-card text-ink-primary">{guide.title}</h2>
                <p className="mt-3 text-copy-primary">{guide.summary}</p>
                <p className="mt-4 font-semibold text-action-primary">Read →</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...englishGuides.slice(0, 6), ...englishGuides.slice(8)].map((guide) => (
              <Link key={guide.href} href={guide.href} className="card-light block">
                <h2 className="font-display text-card text-ink-primary">{guide.title}</h2>
                <p className="mt-3 text-copy-primary">{guide.summary}</p>
                <p className="mt-4 font-semibold text-action-primary">Read →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
