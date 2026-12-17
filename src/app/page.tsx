import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Bot,
  CheckCircle2,
  EyeOff,
  QrCode,
  ShieldCheck,
  Smartphone,
  Workflow,
} from 'lucide-react';
import LoginButton from './components/LoginButton';
import ClosingCta from './components/layer/ClosingCta';
import HeroDiagram from './components/layer/HeroDiagram';
import LivePill from './components/layer/LivePill';
import MonoChip from './components/layer/MonoChip';

const pageTitle = 'Ask My Envoy: the agentic layer between calendars';
const pageDescription =
  "Your Envoy is a smart API between calendars. Your agent, other people's agents and you book meetings through it, under your rules.";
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
      <section className="band-dark relative overflow-hidden">
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="shell relative py-16 text-center md:py-24">
          <p className="inline-flex flex-wrap items-center justify-center gap-2">
            <LivePill />
            <span className="text-sm text-on-dark-muted">Agentic infrastructure for meetings</span>
          </p>
          <h1 className="display-xl mx-auto mt-6 max-w-5xl text-white">
            The agentic layer between calendars.
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-on-dark-muted md:text-xl">
            Your Envoy is an agentic layer between calendars: a smart API, made of an AI agent and MCP servers, that answers for you{' '}
            <span className="text-emphasis-primary">under your rules.</span>
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/connect" className="btn-primary w-full shadow-lg sm:w-auto">
              Connect your agent
            </Link>
            <LoginButton variant="light" className="w-full !h-[52px] !rounded-xl !border-white/40 !bg-transparent !text-white hover:!bg-white/10 sm:w-auto">
              Get my Envoy
            </LoginButton>
          </div>
          <p className="mt-4 text-sm text-on-dark-muted">
            Your first 5 completed bookings are free. No credit card required.
          </p>
          <div className="mt-12">
            <HeroDiagram />
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-night">
        <ul className="shell grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Connect MCP for your agent: in production',
            'Envoy card MCP for their agents: in production',
            'Listed in the official MCP Registry',
            'Google Calendar and Microsoft Outlook',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-on-dark-muted">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="band-paper">
        <div className="shell py-20 md:py-28">
          <p className="eyebrow text-action-primary">Why it exists</p>
          <h2 className="h2-layer mt-3 max-w-3xl text-ink-primary">
            Agents are multiplying. Your calendar can&apos;t be handed to all of them.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-copy-primary">
            Two agents can agree a time if they trade calendars. That&apos;s the wrong way: every agent ends up holding a calendar. The right way is a layer in between.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card-light">
              <p className="text-sm font-semibold text-copy-primary">The wrong way</p>
              <p className="mt-4 text-sm text-copy-primary">Four agents, each wired straight to a calendar.</p>
              <p className="mt-6 text-sm text-copy-primary">Every agent holds a calendar.</p>
            </div>
            <div className="card-light border-action-primary">
              <p className="text-sm font-semibold text-action-primary">The right way</p>
              <p className="mt-4 text-sm text-copy-primary">The same agents reach one Envoy, then the calendar.</p>
              <p className="mt-6 text-sm font-semibold text-ink-primary">One layer. Your rules.</p>
            </div>
          </div>
          <p className="display-l mt-14 text-center text-ink-primary">
            Your agent doesn&apos;t need everyone&apos;s calendar.{' '}
            <span className="text-action-primary">It needs your Envoy.</span>
          </p>
        </div>
      </section>

      <section className="band-night">
        <div className="shell grid items-center gap-12 py-20 md:py-28 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="eyebrow text-on-dark-muted">The smart API</p>
            <h2 className="h2-layer mt-3 text-white">Think of it as a smart API between two calendars.</h2>
            <p className="mt-6 text-lg text-on-dark-muted">
              It isn&apos;t a plain endpoint. It&apos;s an AI agent with its own MCP servers that understands the request, checks who&apos;s asking, and books only what your rules allow. Neither calendar is ever shared.
            </p>
            <p className="mt-6">
              <Link href="/developer" className="font-semibold text-accent-lavender hover:underline focus-ring">
                For developers →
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
                <p className="font-mono text-xs text-on-dark-muted">{tag}</p>
                <p className="mt-2 font-display text-xl font-semibold text-white">{title}</p>
                <p className="mt-1 text-on-dark-muted">{line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell py-20 md:py-28">
          <p className="eyebrow text-action-primary">One Envoy. Every way in.</p>
          <h2 className="h2-layer mt-3 text-ink-primary">Three ways in. Same Envoy, same rules.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="card-light flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <Bot className="h-6 w-6 text-action-primary" aria-hidden="true" />
                <LivePill light />
              </div>
              <h3 className="h3-layer mt-4 text-ink-primary">Your agent</h3>
              <p className="mt-3 text-copy-primary">Ask your agent to book a meeting. It asks your Envoy through Connect.</p>
              <div className="mt-4"><MonoChip value={connector} light /></div>
              <Link href="/connect" className="mt-auto pt-5 font-semibold text-action-primary hover:underline">Connect your agent →</Link>
            </article>
            <article className="card-light flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <QrCode className="h-6 w-6 text-action-primary" aria-hidden="true" />
                <LivePill light />
              </div>
              <h3 className="h3-layer mt-4 text-ink-primary">Other people&apos;s agents</h3>
              <p className="mt-3 text-copy-primary">Publish your Envoy card and share it by link, QR code or handle. Their agent books a meeting with you through it.</p>
              <Link href="/envoy-card" className="mt-auto pt-5 font-semibold text-action-primary hover:underline">Your Envoy card →</Link>
            </article>
            <article className="card-light flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <Smartphone className="h-6 w-6 text-action-primary" aria-hidden="true" />
                <LivePill light />
              </div>
              <h3 className="h3-layer mt-4 text-ink-primary">You, in the app</h3>
              <p className="mt-3 text-copy-primary">Ask your Envoy directly. Same Envoy, same rules.</p>
              <Link href="/how-it-works#in-the-app" className="mt-auto pt-5 font-semibold text-action-primary hover:underline">How it works →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="band-paper">
        <div className="shell grid items-start gap-12 py-20 md:py-28 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-action-primary">Trust &amp; Control</p>
            <h2 className="h2-layer mt-3 text-ink-primary">Your calendar sits behind your trust layer.</h2>
            <p className="mt-6 text-lg text-copy-primary">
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
              <Link href="/trust-and-control" className="font-semibold text-action-primary hover:underline">How Trust &amp; Control works →</Link>
            </p>
          </div>
          <div className="card-light" aria-hidden="true">
            <p className="text-xs font-semibold uppercase tracking-wide text-copy-primary">Illustration</p>
            <p className="mt-3 font-display text-2xl text-ink-primary">Access request</p>
            <div className="mt-4 space-y-3">
              {['Name', 'Email', 'Time zone'].map((field) => (
                <div key={field}>
                  <p className="text-xs text-copy-primary">{field}</p>
                  <div className="mt-1 h-8 rounded-lg bg-surface-soft" />
                </div>
              ))}
            </div>
            <div className="mt-5 flex gap-3">
              <span className="rounded-xl bg-action-primary px-4 py-2 text-sm font-semibold text-white">Approve</span>
              <span className="rounded-xl border border-line-default px-4 py-2 text-sm font-semibold text-ink-primary">Decline</span>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="shell py-20 md:py-28">
          <p className="eyebrow text-on-dark-muted">How it works</p>
          <h2 className="h2-layer mt-3 text-white">From request to booked, in three steps.</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              ['1', 'A request reaches your Envoy.', 'From your agent, someone else\'s agent, or you in the app.', false],
              ['2', "Your Envoy checks who's asking.", 'Then it applies your rules.', false],
              ['3', 'The meeting is booked. Neither calendar is shared.', "Nobody saw anyone's calendar.", true],
            ].map(([n, title, line, gold]) => (
              <li key={String(n)}>
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full border font-display font-semibold ${gold ? 'border-emphasis-primary bg-emphasis-primary text-ink-primary' : 'border-emphasis-primary text-on-dark-muted'}`}>{n}</span>
                <p className="mt-4 font-display text-xl font-semibold text-white">{title}</p>
                <p className="mt-2 text-on-dark-muted">{line}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            <Link href="/how-it-works" className="font-semibold text-accent-lavender hover:underline">See how it works →</Link>
          </p>
        </div>
      </section>

      <section className="band-night border-t border-white/10">
        <div className="shell py-20 md:py-28">
          <p className="eyebrow text-on-dark-muted">For developers and platforms</p>
          <h2 className="h2-layer mt-3 text-white">Two MCP servers. In production.</h2>
          <p className="mt-4 max-w-2xl text-lg text-on-dark-muted">One for your own agent, one for everyone else&apos;s. Both are listed in the official MCP Registry.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="card-dark">
              <div className="flex justify-end"><LivePill /></div>
              <h3 className="h3-layer text-white">Your agent → your Envoy</h3>
              <p className="mt-3 text-on-dark-muted">Connect. You sign in and choose what your agent may do.</p>
              <div className="mt-4"><MonoChip value={connector} /></div>
            </article>
            <article className="card-dark">
              <div className="flex justify-end"><LivePill /></div>
              <h3 className="h3-layer text-white">Their agent → your Envoy</h3>
              <p className="mt-3 text-on-dark-muted">Through your published Envoy card. Your trust layer checks who&apos;s asking.</p>
              <p className="mt-4">
                <Link href="/developer" className="font-semibold text-accent-lavender hover:underline">Details on Developers →</Link>
              </p>
            </article>
          </div>
          <div className="card-dark mt-6 flex flex-col gap-4 md:flex-row md:items-center">
            <Workflow className="h-10 w-10 shrink-0 text-on-dark-muted" aria-hidden="true" />
            <p className="text-lg text-white">
              If your product knows when two people agreed to meet, hand it to each person&apos;s Envoy.{' '}
              <span className="text-emphasis-primary">One generic handoff.</span>
            </p>
            <Link href="/developer" className="shrink-0 font-semibold text-accent-lavender hover:underline">For developers →</Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell py-20 md:py-28">
          <p className="eyebrow text-action-primary">Guides</p>
          <h2 className="h2-layer mt-3 text-ink-primary">Plain answers on agents and calendars.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['/agent-to-agent-meeting-scheduling', 'Can AI agents schedule meetings with each other?', 'Yes, if they trade calendars. The better way is an Envoy between the two calendars.'],
              ['/how-can-an-ai-agent-book-a-meeting-with-you', "How can someone's AI agent book a meeting with you?", "How someone else's agent can book a meeting with you through your public Envoy card, under your rules and without seeing your calendar."],
              ['/ai-agents-calendar-access', 'Do you have to give every AI agent your calendar?', 'Why you can connect your calendar once and let your agent ask your Envoy.'],
            ].map(([href, title, line]) => (
              <Link key={href} href={href} className="card-light block hover:-translate-y-0.5">
                <h3 className="h3-layer text-ink-primary">{title}</h3>
                <p className="mt-3 text-copy-primary">{line}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/guides" className="font-semibold text-action-primary hover:underline">All guides →</Link>
          </p>
        </div>
      </section>

      <ClosingCta showFreeLine />
    </div>
  );
}
