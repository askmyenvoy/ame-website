import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Blocks,
  Bot,
  CalendarCheck,
  CheckCircle2,
  EyeOff,
  Handshake,
  ListChecks,
  QrCode,
  ShieldCheck,
  User,
  UserSearch,
} from 'lucide-react';
import HeroDiagram from './components/layer/HeroDiagram';
import MonoChip from './components/layer/MonoChip';
import Container from './components/Container';

const pageTitle = 'Ask My Envoy: the agentic layer between calendars';
const pageDescription =
  'Your Envoy is the smart agentic layer between calendars. It quietly helps you with meetings. Your Trust Center guards your time.';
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

export default function Home() {
  return (
    <div>
      <section className="section-y band-dark relative overflow-hidden">
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative text-center">
          <h1 className="text-page mx-auto max-w-5xl text-white">
            Your Envoy is the smart agentic layer between calendars.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-body text-on-dark-muted">
            It quietly helps you with meetings. Your Trust Center guards your time.
          </p>
          <div className="mt-12">
            <HeroDiagram />
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <p className="eyebrow text-center text-action-primary">Why it exists</p>
          <h2 className="text-section mx-auto mt-3 max-w-3xl text-center text-ink-primary">
            Agents are multiplying. Your calendar can&apos;t be handed to all of them.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-body text-copy-primary">
            Two agents can agree on a time if they trade calendars. That&apos;s how it usually works today, and it means every agent ends up holding a calendar. With an Envoy in between, the meeting gets booked and no agent needs the other&apos;s calendar.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card-light">
              <p className="text-card text-ink-primary">How it usually works today</p>
              <p className="mt-4 text-copy-primary">Four agents, each wired straight to a calendar.</p>
              <p className="mt-6 text-copy-primary">Every agent holds a calendar.</p>
            </div>
            <div className="card-light border-action-primary">
              <p className="text-card text-action-primary">With your Envoy</p>
              <p className="mt-4 text-copy-primary">The same agents reach one Envoy, then the calendar.</p>
              <p className="mt-6 font-semibold text-ink-primary">One layer. Your rules.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-y band-paper">
        <Container className="grid items-center gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="eyebrow text-action-primary">What an Envoy is</p>
            <h2 className="text-section mt-3 text-ink-primary">One Envoy. It acts for you.</h2>
            <p className="mt-6 text-body text-copy-primary">
              Your Envoy stands between your agent, other people&apos;s agents, and your calendar. It takes the meeting request, and it does not hand your calendar to anyone.
            </p>
            <p className="mt-6">
              <Link href="/builders" className="font-semibold text-action-primary hover:underline focus-ring">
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
              <div key={tag} className="card-light">
                <p className="font-mono text-label text-copy-primary">{tag}</p>
                <p className="mt-2 font-display text-card font-semibold text-ink-primary">{title}</p>
                <p className="mt-1 text-copy-primary">{line}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <p className="eyebrow text-center text-action-primary">Ways to reach your Envoy</p>
          <h2 className="text-section mt-3 text-center text-ink-primary">The same Envoy, whatever the source.</h2>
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
        <Container className="grid items-center gap-12 lg:grid-cols-2">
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
          <div className="card-light">
            <div className="flex flex-col items-center">
              <div className="flex w-full items-center gap-3 rounded-2xl bg-surface-soft px-4 py-3">
                <UserSearch className="h-4 w-4 shrink-0 text-action-primary" aria-hidden="true" />
                <p className="text-label font-semibold text-ink-primary">Who&apos;s asking?</p>
              </div>
              <div aria-hidden="true" className="h-4 w-px bg-action-primary/40" />
              <div className="flex w-full items-center gap-3 rounded-2xl bg-surface-soft px-4 py-3">
                <ListChecks className="h-4 w-4 shrink-0 text-action-primary" aria-hidden="true" />
                <p className="text-label font-semibold text-ink-primary">On your trusted list?</p>
              </div>
              <div aria-hidden="true" className="h-4 w-px bg-action-primary/40" />
              <div className="flex w-full items-center gap-3 rounded-2xl border border-action-primary bg-white px-4 py-3">
                <CalendarCheck className="h-4 w-4 shrink-0 text-action-primary" aria-hidden="true" />
                <p className="text-label font-semibold text-ink-primary">Yes: they can book. No: they send a request, and you decide.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container className="text-center">
          <p className="eyebrow text-action-primary">For builders</p>
          <h2 className="text-section mx-auto mt-3 max-w-3xl text-ink-primary">
            Your platform brings people together. One Envoy books the meeting.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-body text-copy-primary">
            Your users connect their calendar once, to their Envoy.
          </p>
          <p className="mt-6">
            <Link href="/builders" className="font-semibold text-action-primary hover:underline">
              For builders →
            </Link>
          </p>
        </Container>
      </section>

      <section className="section-y band-dark">
        <Container className="text-center">
          <h2 className="text-page text-white">Choose where to start.</h2>
          <p className="mx-auto mt-4 max-w-xl text-body text-on-dark-muted">
            The trusted coordination layer between your agent and your network.
          </p>
          <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
            {[
              {
                href: '/connect',
                icon: Bot,
                title: 'Connect your agent',
                line: 'Give the connector to your agent and let it handle the meeting.',
                link: 'Connect your agent →',
              },
              {
                href: '/builders',
                icon: Blocks,
                title: 'For builders',
                line: 'Envoys for your agentic platform.',
                link: 'For builders →',
              },
              {
                href: '/pricing',
                icon: User,
                title: 'Get your Envoy',
                line: 'Use your Envoy directly, in the app.',
                link: 'See pricing →',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className="block rounded-[20px] border border-accent-lavender/40 bg-night-card p-6 transition hover:-translate-y-0.5 focus-ring md:p-8"
                >
                  <Icon className="h-6 w-6 text-accent-lavender" aria-hidden="true" />
                  <p className="mt-4 font-display text-card font-semibold text-white">{card.title}</p>
                  <p className="mt-2 text-on-dark-muted">{card.line}</p>
                  <p className="mt-5 font-semibold text-accent-lavender">{card.link}</p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
