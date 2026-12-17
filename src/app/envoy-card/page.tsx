import type { Metadata } from 'next';
import Link from 'next/link';
import { EyeOff, ScanLine, ShieldCheck } from 'lucide-react';
import LoginButton from '../components/LoginButton';
import ClosingCta from '../components/layer/ClosingCta';
import LivePill from '../components/layer/LivePill';
import NextCard from '../components/layer/NextCard';

const description =
  "Publish your Envoy card and share it by link, QR code or handle. Other people's agents book meetings with you under your rules, without your calendar.";

export const metadata: Metadata = {
  title: 'Your Envoy card',
  description,
  alternates: { canonical: 'https://askmyenvoy.com/envoy-card' },
  openGraph: {
    title: 'Your Envoy card | Ask My Envoy',
    description,
    url: 'https://askmyenvoy.com/envoy-card',
    type: 'website',
    siteName: 'Ask My Envoy',
    locale: 'en_US',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy." }],
  },
  twitter: { card: 'summary_large_image', title: 'Your Envoy card | Ask My Envoy', description, images: ['/og-card.png'] },
  robots: 'index, follow',
};

const faqs = [
  ['Do they need an Envoy?', "No. Their agent doesn't need an account, an app or an Envoy of its own to reach yours."],
  ['Will they have to sign in?', 'Depending on your settings, your trust layer may ask them to sign in to confirm who they are.'],
  ["What if they aren't on my trusted list?", 'They send a request, and you decide.'],
  ['Does their agent see my calendar?', 'No. It picks from the times your Envoy offers. Neither calendar is shared.'],
] as const;

export default function EnvoyCardPage() {
  return (
    <div>
      <section className="band-dark">
        <div className="shell grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm text-on-dark-faint">Product / Your Envoy card</p>
            <p className="mt-4 inline-flex items-center gap-2"><LivePill /><span className="text-sm text-on-dark-muted">Envoy card</span></p>
            <h1 className="display-l mt-4 text-white">Let other people&apos;s agents book you.</h1>
            <p className="mt-5 max-w-xl text-lg text-on-dark-muted">
              Publish your Envoy card and share it by link, QR code or handle. Their agent reaches your Envoy, your trust layer checks who&apos;s asking, and the meeting is booked under your rules.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LoginButton className="!h-[52px] !rounded-xl">Get my Envoy</LoginButton>
              <Link href="/how-it-works#their-agent" className="btn-secondary-dark">How it works</Link>
            </div>
          </div>
          <figure className="card-dark" aria-label="Illustration of an Envoy card. The name Alex Martin is a placeholder, with a decorative QR block and the line Ask my Envoy.">
            <div className="rounded-2xl border border-white/15 bg-night-950/50 p-6">
              <p className="font-display text-2xl font-semibold text-white">Alex Martin</p>
              <div className="mt-5 grid w-24 grid-cols-5 gap-1" aria-hidden="true">
                {[
                  1, 1, 1, 0, 1,
                  1, 0, 1, 0, 1,
                  1, 1, 1, 0, 1,
                  0, 0, 1, 1, 0,
                  1, 0, 1, 0, 1,
                ].map((cell, index) => (
                  <span key={index} className={`h-4 rounded-[2px] ${cell ? 'bg-white' : 'bg-white/15'}`} />
                ))}
              </div>
              <p className="mt-5 text-sm text-on-dark-muted">Ask my Envoy</p>
            </div>
            <figcaption className="mt-3 text-xs text-on-dark-faint">Illustration</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell py-20">
          <h2 className="h2-layer text-ink-primary">Share it. Their agent books.</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['1', 'Create and publish your card.', "Every Envoy owner can create a card. It's reachable once you publish it."],
              ['2', 'Share it your way.', 'A link in your signature, a QR code on a badge or slide, or your handle.'],
              ['3', 'Their agent books under your rules.', 'Their agent gives a name, email and time zone, and picks from the times your Envoy offers.'],
            ].map(([n, title, line]) => (
              <li key={n} className="card-light">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-action-primary font-display text-action-primary">{n}</span>
                <p className="mt-4 font-display text-xl font-semibold text-ink-primary">{title}</p>
                <p className="mt-2 text-copy-primary">{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band-paper">
        <div className="shell py-20">
          <h2 className="h2-layer text-ink-primary">Who&apos;s asking comes first.</h2>
          <p className="mt-6 max-w-3xl text-lg text-copy-primary">
            Their agent doesn&apos;t need an account, an app or an Envoy of its own to reach yours. But your trust layer first asks who&apos;s asking. Depending on your settings, that means signing in to confirm who they are. If they aren&apos;t on your trusted list yet, they send a request, and you decide.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell space-y-8 py-20">
          <h2 className="h2-layer text-ink-primary">What stays with you</h2>
          {[
            [EyeOff, 'Your calendar stays private.', 'Their agent only gets the times your Envoy offers.'],
            [ShieldCheck, 'Your rules, every time.', 'Nobody books you without your permission.'],
            [ScanLine, 'Made for the moment you meet.', 'Someone scans your QR at an event. Their agent books the follow-up.'],
          ].map(([Icon, title, line]) => {
            const Glyph = Icon as typeof EyeOff;
            return (
              <div key={String(title)} className="flex gap-4">
                <Glyph className="h-10 w-10 shrink-0 text-action-primary" aria-hidden="true" />
                <div>
                  <h3 className="h3-layer text-ink-primary">{title as string}</h3>
                  <p className="mt-1 text-copy-primary">{line as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="band-paper">
        <div className="shell max-w-3xl py-20">
          <h2 className="h2-layer text-ink-primary">Questions</h2>
          <div className="mt-6 divide-y divide-line-default border-y border-line-default">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold text-ink-primary focus-ring">{q}</summary>
                <p className="mt-2 text-copy-primary">{a}</p>
              </details>
            ))}
            <div className="py-4 text-copy-primary">
              <p className="font-semibold text-ink-primary">Where can I read more?</p>
              <p className="mt-2">
                <Link href="/how-can-an-ai-agent-book-a-meeting-with-you" className="text-action-primary hover:underline">How can someone&apos;s AI agent book a meeting with you?</Link>
                {' · '}
                <Link href="/developer" className="text-action-primary hover:underline">For developers</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <NextCard href="/trust-and-control" title="Trust & Control" line="Your rules decide who gets through." />
      <ClosingCta />
    </div>
  );
}
