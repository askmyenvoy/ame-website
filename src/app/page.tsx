import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Bot,
  CheckCircle2,
  EyeOff,
  Handshake,
  QrCode,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import HeroDiagram from './components/layer/HeroDiagram';
import MonoChip from './components/layer/MonoChip';
import Container from './components/Container';

const pageTitle = 'Ask My Envoy: the agentic layer between calendars';
const pageDescription =
  'Your Envoy is the agent between the agents. It is the smart agentic layer between calendars, and your Trust Center guards your time.';
const ogTitle = 'The agentic layer between calendars. | Ask My Envoy';
const ogDescription = 'The trusted coordination layer between your agent and your network.';

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: 'https://askmyenvoy.com/' },
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: 'https://askmyenvoy.com/',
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
    title: ogTitle,
    description: ogDescription,
    images: ['/og-card.png'],
  },
  robots: 'index, follow',
};

const connector = 'https://connect.askmyenvoy.com/mcp';
const heroImageFile = path.join(process.cwd(), 'public/assets/images/homepage/hero.webp');
const hasHeroImage = fs.existsSync(heroImageFile);

export default function Home() {
  return (
    <div>
      <section className="section-y band-dark relative overflow-hidden">
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative text-center">
          <p className="text-label text-on-dark-muted">Meetings, handled for you</p>
          <h1 className="text-page mx-auto mt-6 max-w-5xl text-white">
            The agent between the agents.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-body text-on-dark-muted">
            Your Envoy is the smart agentic layer between calendars. It quietly helps you with meetings. Your Trust Center guards your time.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/how-it-works" className="btn-primary text-label w-full shadow-lg sm:w-auto">
              For you
            </Link>
            <Link href="/builders" className="inline-flex h-[52px] w-full items-center justify-center rounded-xl border border-white/40 bg-transparent px-6 text-label text-white transition-colors hover:bg-white/10 focus-ring sm:w-auto">
              For builders
            </Link>
          </div>
          <p className="mt-4 text-label text-on-dark-muted">
            Your first 5 completed bookings are free. No credit card required.
          </p>
          <div className="mt-12">
            {hasHeroImage ? (
              <Image
                src="/assets/images/homepage/hero.webp"
                alt="Your agent, you, and their agent reach Your Envoy. Your rules decide, then the meeting is booked. Neither calendar is shared."
                width={1600}
                height={900}
                priority
                className="mx-auto aspect-video h-auto w-full rounded-[20px] object-cover"
              />
            ) : (
              <HeroDiagram />
            )}
          </div>
        </Container>
      </section>

      <section className="section-y border-y border-white/10 bg-night">
        <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Connect MCP for your agent',
            'Envoy card MCP for their agents',
            'Listed in the official MCP Registry',
            'Google Calendar and Microsoft Outlook',
          ].map((item) => (
            <li key={item} className="text-label text-on-dark-muted">
              {item}
            </li>
          ))}
        </ul>
        </Container>
      </section>

      <section className="section-y band-paper">
        <Container>
          <p className="eyebrow text-action-primary">Why it exists</p>
          <h2 className="text-section mt-3 max-w-3xl text-ink-primary">
            Agents are multiplying. Your calendar can&apos;t be handed to all of them.
          </h2>
          <p className="mt-6 max-w-2xl text-body text-copy-primary">
            Two agents can agree on a time if they trade calendars. That&apos;s the wrong way, because every agent ends up holding a calendar. The right way is an agent in between.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card-light">
              <p className="text-label font-semibold text-copy-primary">The wrong way</p>
              <p className="mt-4 text-label text-copy-primary">Four agents, each wired straight to a calendar.</p>
              <p className="mt-6 text-label text-copy-primary">Every agent holds a calendar.</p>
            </div>
            <div className="card-light border-action-primary">
              <p className="text-label font-semibold text-action-primary">The right way</p>
              <p className="mt-4 text-label text-copy-primary">The same agents reach one Envoy, then the calendar.</p>
              <p className="mt-6 text-label font-semibold text-ink-primary">One layer. Your rules.</p>
            </div>
          </div>
          <p className="text-page mt-14 text-center text-ink-primary">
            Your agent doesn&apos;t need everyone&apos;s calendar.{' '}
            <span className="text-action-primary">It needs your Envoy.</span>
          </p>
        </Container>
      </section>

      <section className="section-y band-night">
        <Container className="grid items-center gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="eyebrow text-on-dark-muted">What an Envoy is</p>
            <h2 className="text-section mt-3 text-white">One Envoy. It acts for you.</h2>
            <p className="mt-6 text-body text-on-dark-muted">
              Your Envoy stands between your agent, other people&apos;s agents, and your calendar. It takes the meeting request, and it does not hand your calendar to anyone.
            </p>
            <p className="mt-6">
              <Link href="/builders" className="font-semibold text-accent-lavender hover:underline focus-ring">
                For builders →
              </Link>
            </p>
          </div>
          <div className="space-y-4 lg:col-span-3">
            {[
              ['01 · intent', 'Understands the request', 'Who, when, how long, in plain language.'],
              ['02 · trust', "Checks who's asking", 'Your trust layer decides who gets through.'],
              ['03 · booking', 'Books under your rules', 'Only the times your rules allow.'],
            ].map(([tag, title, line]) => (
              <div key={tag} className="card-dark">
                <p className="font-mono text-label text-on-dark-muted">{tag}</p>
                <p className="mt-2 font-display text-card font-semibold text-white">{title}</p>
                <p className="mt-1 text-on-dark-muted">{line}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <p className="eyebrow text-action-primary">Ways to reach your Envoy</p>
          <h2 className="text-section mt-3 text-ink-primary">The same Envoy, whatever the source.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="card-light flex flex-col">
              <Bot className="h-6 w-6 text-action-primary" aria-hidden="true" />
              <h3 className="text-card mt-4 text-ink-primary">Your agent</h3>
              <p className="mt-3 text-copy-primary">Your agent asks your Envoy.</p>
              <div className="mt-4"><MonoChip value={connector} light /></div>
              <Link href="/connect" className="mt-auto pt-5 font-semibold text-action-primary hover:underline">Connect your agent →</Link>
            </article>
            <article className="card-light flex flex-col">
              <QrCode className="h-6 w-6 text-action-primary" aria-hidden="true" />
              <h3 className="text-card mt-4 text-ink-primary">Envoy Card</h3>
              <p className="mt-3 text-copy-primary">Your public invitation to connect and book a meeting.</p>
              <Link href="/envoy-card" className="mt-auto pt-5 font-semibold text-action-primary hover:underline">Envoy Card →</Link>
            </article>
            <article className="card-light flex flex-col">
              <Handshake className="h-6 w-6 text-action-primary" aria-hidden="true" />
              <h3 className="text-card mt-4 text-ink-primary">Networking Card</h3>
              <p className="mt-3 text-copy-primary">Met someone? His agent reaches you to book the follow-up.</p>
              <Link href="/networking-card" className="mt-auto pt-5 font-semibold text-action-primary hover:underline">Networking Card →</Link>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-y band-paper">
        <Container className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-action-primary">Trust Center</p>
            <h2 className="text-section mt-3 text-ink-primary">The guardian of your calendar.</h2>
            <p className="mt-6 text-body text-copy-primary">
              Their agent doesn&apos;t need an account, an app or an Envoy of its own to reach yours. But your trust layer first asks who&apos;s asking. Depending on your settings, that means signing in to confirm who they are. If they aren&apos;t on your trusted list yet, they send a request, and you decide.
            </p>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-3">
                <ShieldCheck className="h-6 w-6 shrink-0 text-action-primary" aria-hidden="true" />
                <span className="font-semibold text-ink-primary">Nobody books you without your permission.</span>
              </li>
              <li className="flex gap-3">
                <EyeOff className="h-6 w-6 shrink-0 text-action-primary" aria-hidden="true" />
                <span className="font-semibold text-ink-primary">Someone else&apos;s Envoy only sees free or busy. Never titles, people or details.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-action-primary" aria-hidden="true" />
                <span className="font-semibold text-ink-primary">Your agent shows you each change first and applies it after your yes.</span>
              </li>
            </ul>
            <p className="mt-6">
              <Link href="/trust-center" className="font-semibold text-action-primary hover:underline">Trust Center →</Link>
            </p>
          </div>
          <div className="card-light" aria-hidden="true">
            <p className="text-label font-semibold uppercase text-copy-primary">Illustration</p>
            <p className="mt-3 font-display text-card text-ink-primary">Access request</p>
            <div className="mt-4 space-y-3">
              {['Name', 'Email', 'Time zone'].map((field) => (
                <div key={field}>
                  <p className="text-label text-copy-primary">{field}</p>
                  <div className="mt-1 h-8 rounded-lg bg-surface-soft" />
                </div>
              ))}
            </div>
            <div className="mt-5 flex gap-3">
              <span className="rounded-xl bg-action-primary px-4 py-2 text-label font-semibold text-white">Approve</span>
              <span className="rounded-xl border border-line-default px-4 py-2 text-label font-semibold text-ink-primary">Decline</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-y band-dark">
        <Container>
          <p className="eyebrow text-on-dark-muted">How it works</p>
          <h2 className="text-section mt-3 text-white">From request to booked, in three steps.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ['1', 'A request comes in.', "From you, from your agent, from someone you know, from someone you don't, from someone else's agent, or from an agentic platform.", false],
              ['2', 'Your Trust Center checks whether it is allowed.', 'It is the guardian of your calendar. If someone asks for access, your Envoy reviews the request with you.', false],
              ['3', 'The meeting is booked.', 'No back-and-forth, and no micromanaging your agent.', true],
            ].map(([n, title, line, gold]) => (
              <li key={String(n)}>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full border font-display font-semibold ${gold ? 'border-emphasis-primary bg-emphasis-primary text-ink-primary' : 'border-emphasis-primary text-on-dark-muted'}`}>{n}</span>
                <p className="mt-4 font-display text-card font-semibold text-white">{title}</p>
                <p className="mt-2 text-on-dark-muted">{line}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link href="/how-it-works" className="font-semibold text-accent-lavender hover:underline">See how it works →</Link>
          </p>
        </Container>
      </section>

      <section className="section-y band-night border-t border-white/10">
        <Container>
          <p className="eyebrow text-on-dark-muted">For builders</p>
          <h2 className="text-section mt-3 text-white">Your platform brings people together. One Envoy books the meeting.</h2>
          <p className="mt-4 max-w-2xl text-body text-on-dark-muted">Your users connect their calendar once, to their Envoy.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="card-dark">
              <h3 className="text-card text-white">Your agent → your Envoy</h3>
              <p className="mt-3 text-on-dark-muted">Connect. You sign in and choose what your agent may do.</p>
              <div className="mt-4"><MonoChip value={connector} /></div>
            </article>
            <article className="card-dark">
              <h3 className="text-card text-white">Their agent → your Envoy</h3>
              <p className="mt-3 text-on-dark-muted">Through your published Envoy card. Your trust layer checks who&apos;s asking.</p>
              <p className="mt-4">
                <Link href="/builders" className="font-semibold text-accent-lavender hover:underline">For builders →</Link>
              </p>
            </article>
          </div>
          <div className="card-dark mt-6 flex flex-col gap-4 md:flex-row md:items-center">
            <Workflow className="h-10 w-10 shrink-0 text-on-dark-muted" aria-hidden="true" />
            <p className="text-body text-white">
              If your product knows when two people agreed to meet, hand it to each person&apos;s Envoy.{' '}
              <span className="font-semibold">One generic handoff.</span>
            </p>
            <Link href="/builders" className="shrink-0 font-semibold text-accent-lavender hover:underline">For builders →</Link>
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <p className="eyebrow text-action-primary">Articles</p>
          <h2 className="text-section mt-3 text-ink-primary">Plain answers on agents and calendars.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['/articles/agent-to-agent-meeting-scheduling', 'Can AI agents schedule meetings with each other?', 'Yes, if they trade calendars. The better way is an Envoy between the two calendars.'],
              ['/articles/how-can-an-ai-agent-book-a-meeting-with-you', "How can someone's AI agent book a meeting with you?", "How someone else's agent can book a meeting with you through your public Envoy card, under your rules and without seeing your calendar."],
              ['/articles/ai-agents-calendar-access', 'Do you have to give every AI agent your calendar?', 'Why you can connect your calendar once and let your agent ask your Envoy.'],
            ].map(([href, title, line]) => (
              <Link key={href} href={href} className="card-light block hover:-translate-y-0.5">
                <h3 className="text-card text-ink-primary">{title}</h3>
                <p className="mt-3 text-copy-primary">{line}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/articles" className="font-semibold text-action-primary hover:underline">All articles →</Link>
          </p>
        </Container>
      </section>

      <section className="section-y band-dark">
        <Container className="text-center">
          <h2 className="text-page text-white">Get your Envoy.</h2>
          <p className="mx-auto mt-4 max-w-xl text-body text-on-dark-muted">
            The trusted coordination layer between your agent and your network.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/how-it-works" className="btn-primary text-label w-full sm:w-auto">
              For you
            </Link>
            <Link href="/builders" className="btn-secondary-dark text-label w-full sm:w-auto">
              For builders
            </Link>
          </div>
          <p className="mt-4 text-label text-on-dark-muted">
            Your first 5 completed bookings are free. No credit card required.
          </p>
        </Container>
      </section>
    </div>
  );
}
