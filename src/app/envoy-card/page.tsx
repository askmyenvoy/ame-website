import type { Metadata } from 'next';
import Link from 'next/link';
import { EyeOff, ShieldCheck } from 'lucide-react';
import LoginButton from '../components/LoginButton';
import ClosingCta from '../components/layer/ClosingCta';
import NextCard from '../components/layer/NextCard';
import Container from '../components/Container';

const description = 'Your public invitation to connect and book a meeting.';

export const metadata: Metadata = {
  title: 'Envoy Card',
  description,
  alternates: { canonical: 'https://askmyenvoy.com/envoy-card' },
  openGraph: {
    title: 'Envoy Card | Ask My Envoy',
    description,
    url: 'https://askmyenvoy.com/envoy-card',
    type: 'website',
    siteName: 'Ask My Envoy',
    locale: 'en_US',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy." }],
  },
  twitter: { card: 'summary_large_image', title: 'Envoy Card | Ask My Envoy', description, images: ['/og-card.png'] },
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
      <section className="section-y bg-white">
        <Container>
          <h1 className="page-title text-center text-ink-primary">Envoy Card</h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-card text-ink-primary">
            Your public invitation to connect and book a meeting.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <LoginButton className="!h-[52px] !rounded-xl">Get my Envoy</LoginButton>
            <Link href="/how-it-works" className="btn-secondary-light text-label">How it works</Link>
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-section text-center text-ink-primary">Publish your name.</h2>
            <p className="mt-5 max-w-xl text-body text-copy-primary">
              Publish your Envoy card and share it by link, QR code or handle. Their agent reaches your Envoy, your trust layer checks who&apos;s asking, and the meeting is booked under your rules.
            </p>
          </div>
          <figure className="card-dark" aria-label="Illustration of an Envoy card. The name Alex Martin is a placeholder, with a decorative QR block and the line Ask my Envoy.">
            <div className="rounded-2xl border border-white/15 bg-night-card p-6">
              <p className="font-display text-card font-semibold text-white">Alex Martin</p>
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
              <p className="mt-5 text-label text-on-dark-muted">Ask my Envoy</p>
            </div>
            <figcaption className="mt-3 text-label text-on-dark-muted">Illustration</figcaption>
          </figure>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <h2 className="text-section text-center text-ink-primary">Share it. Their agent books.</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ['1', 'Create and publish your card.', "Every Envoy owner can create a card. It's reachable once you publish it."],
              ['2', 'Share it your way.', 'A link in your signature, a QR code on a badge or slide, or your handle.'],
              ['3', 'Their agent books under your rules.', 'Their agent gives a name, email and time zone, and picks from the times your Envoy offers.'],
            ].map(([n, title, line]) => (
              <li key={n} className="card-light">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-action-primary font-display text-action-primary">{n}</span>
                <p className="mt-4 font-display text-card font-semibold text-ink-primary">{title}</p>
                <p className="mt-2 text-copy-primary">{line}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-y band-paper">
        <Container>
          <h2 className="text-section text-center text-ink-primary">Who&apos;s asking comes first.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-body text-copy-primary">
            Their agent doesn&apos;t need an account, an app or an Envoy of its own to reach yours. But your trust layer first asks who&apos;s asking. Depending on your settings, that means signing in to confirm who they are. If they aren&apos;t on your trusted list yet, they send a request, and you decide.
          </p>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container className="space-y-8">
          <h2 className="text-section text-center text-ink-primary">What stays with you</h2>
          {[
            [EyeOff, 'Your calendar stays private.', 'Their agent only gets the times your Envoy offers.'],
            [ShieldCheck, 'Your rules, every time.', 'Nobody books you without your permission.'],
          ].map(([Icon, title, line]) => {
            const Glyph = Icon as typeof EyeOff;
            return (
              <div key={String(title)} className="flex gap-4">
                <Glyph className="h-10 w-10 shrink-0 text-action-primary" aria-hidden="true" />
                <div>
                  <h3 className="text-card text-ink-primary">{title as string}</h3>
                  <p className="mt-1 text-copy-primary">{line as string}</p>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <section className="section-y section-standard bg-surface-soft">
        <Container width="read">
          <h2 className="text-section text-center text-ink-primary">Frequently asked questions</h2>
          <div className="mt-7 w-full divide-y divide-line-default border-y border-line-default text-left">
            {faqs.map(([q, a]) => (
              <div key={q} className="py-6">
                <h3 className="text-card text-ink-primary">{q}</h3>
                <p className="text-body mt-2 text-copy-primary">{a}</p>
              </div>
            ))}
            <div className="py-6">
              <h3 className="text-card text-ink-primary">Where can I read more?</h3>
              <p className="text-body mt-2 text-copy-primary">
                <Link href="/articles/how-can-an-ai-agent-book-a-meeting-with-you" className="text-action-primary hover:underline">How can someone&apos;s AI agent book a meeting with you?</Link>
                {' · '}
                <Link href="/builders" className="text-action-primary hover:underline">For builders</Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <NextCard href="/networking-card" title="Networking Card" line="Met someone? Let your agents handle the follow-up." />
      <ClosingCta />
    </div>
  );
}
