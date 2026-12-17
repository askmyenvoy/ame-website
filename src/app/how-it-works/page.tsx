import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import LoginButton from '../components/LoginButton';
import ClosingCta from '../components/layer/ClosingCta';
import LivePill from '../components/layer/LivePill';
import MonoChip from '../components/layer/MonoChip';
import NextCard from '../components/layer/NextCard';

const description =
  "One Envoy, three ways in: your agent, other people's agents through your Envoy card, and you in the app. Your rules decide. Neither calendar is shared.";

export const metadata: Metadata = {
  title: 'How it works',
  description,
  alternates: { canonical: 'https://askmyenvoy.com/how-it-works' },
  openGraph: {
    title: 'How it works | Ask My Envoy',
    description,
    url: 'https://askmyenvoy.com/how-it-works',
    type: 'website',
    siteName: 'Ask My Envoy',
    locale: 'en_US',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy." }],
  },
  twitter: { card: 'summary_large_image', title: 'How it works | Ask My Envoy', description, images: ['/og-card.png'] },
  robots: 'index, follow',
};

export default function HowItWorksPage() {
  return (
    <div>
      <section className="band-dark">
        <div className="shell py-16 md:py-20">
          <p className="text-sm text-on-dark-muted">Product / How it works</p>
          <p className="eyebrow mt-4 text-on-dark-muted">How it works</p>
          <h1 className="display-l mt-4 max-w-3xl text-white">One Envoy. Three ways in.</h1>
          <p className="mt-5 max-w-3xl text-lg text-on-dark-muted">
            Your Envoy is an agentic layer between calendars: a smart API, made of an AI agent and MCP servers, that answers for you under your rules.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/connect" className="btn-primary">Connect your agent</Link>
            <LoginButton variant="light" className="!h-[52px] !rounded-xl !border-white/40 !bg-transparent !text-white hover:!bg-white/10">
              Get my Envoy
            </LoginButton>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell py-20">
          <h2 className="h2-layer text-ink-primary">From request to booked.</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            <li className="card-light"><p className="font-display text-xl text-ink-primary">A request reaches your Envoy.</p><p className="mt-2 text-copy-primary">From your agent, someone else&apos;s agent, or you in the app.</p></li>
            <li className="card-light"><p className="font-display text-xl text-ink-primary">Your Envoy checks who&apos;s asking.</p><p className="mt-2 text-copy-primary">Then it applies your rules.</p></li>
            <li className="card-featured"><p className="font-display text-xl text-ink-primary">The meeting is booked. Neither calendar is shared.</p></li>
          </ol>
        </div>
      </section>

      <section id="your-agent" className="band-paper">
        <div className="shell grid gap-8 py-20 lg:grid-cols-2">
          <div>
            <LivePill light />
            <h2 className="h2-layer mt-4 text-ink-primary">Ask your agent to book a meeting.</h2>
            <p className="mt-4 text-lg text-copy-primary">Your agent asks your Envoy through Connect. Your Envoy coordinates with each person through their Trust Center. Your agent confirms with you before anything is booked.</p>
            <div className="mt-5"><MonoChip value="https://connect.askmyenvoy.com/mcp" light /></div>
            <p className="mt-5"><Link href="/connect" className="font-semibold text-action-primary hover:underline">Connect your agent →</Link></p>
          </div>
        </div>
      </section>

      <section id="their-agent" className="bg-white">
        <div className="shell py-20">
          <LivePill light />
          <h2 className="h2-layer mt-4 text-ink-primary">Let other people&apos;s agents book you.</h2>
          <p className="mt-4 max-w-3xl text-lg text-copy-primary">Publish your Envoy card and share it by link, QR code or handle. Their agent reaches your Envoy, your trust layer checks who&apos;s asking, and the meeting is booked under your rules.</p>
          <p className="mt-5"><Link href="/envoy-card" className="font-semibold text-action-primary hover:underline">Your Envoy card →</Link></p>
        </div>
      </section>

      <section id="in-the-app" className="band-paper">
        <div className="shell py-20">
          <LivePill light />
          <h2 className="h2-layer mt-4 text-ink-primary">Or ask your Envoy yourself.</h2>
          <p className="mt-4 text-lg text-copy-primary">No need to annoy everyone asking if they&apos;re available next Tuesday.</p>
          <p className="mt-4 text-copy-primary">Once your Envoy is set up, click My Envoy in the top bar to open the conversation.</p>
          <ol className="mt-8 space-y-6">
            <li><p className="font-display text-xl text-ink-primary">1. Tell your Envoy what you want</p><p className="mt-1 text-copy-primary">Tell it who you want to meet and when.</p></li>
            <li><p className="font-display text-xl text-ink-primary">2. Your Envoy proposes the times that work</p><p className="mt-1 text-copy-primary">It checks the calendars it has access to and comes back with the times that work for everyone.</p></li>
            <li><p className="font-display text-xl text-ink-primary">3. Pick a time and complete the details</p><p className="mt-1 text-copy-primary">Choose the time, duration and meeting title. If you leave something out, your Envoy asks for what it needs before scheduling the meeting and sending the invitations.</p></li>
          </ol>
          <p className="mt-8 text-copy-primary">No scheduling ping-pong. Just a meeting in the calendar.</p>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell py-16">
          <Link href="/trust-and-control" className="card-light flex items-center gap-4">
            <ShieldCheck className="h-10 w-10 text-action-primary" aria-hidden="true" />
            <span className="font-display text-2xl text-ink-primary">Every way in goes through your trust layer. <span className="text-action-primary">Your rules decide.</span></span>
          </Link>
        </div>
      </section>

      <NextCard href="/connect" title="Your agent" line="Connect your agent in a few minutes." />
      <ClosingCta />
      <p className="bg-night-800 pb-10 text-center">
        <Link href="/pricing" className="font-semibold text-accent-lavender hover:underline">See pricing →</Link>
      </p>
    </div>
  );
}
