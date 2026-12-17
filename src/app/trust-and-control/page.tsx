import type { Metadata } from 'next';
import Link from 'next/link';
import { Bot, KeyRound, Plug, ShieldCheck, Users } from 'lucide-react';
import ClosingCta from '../components/layer/ClosingCta';
import NextCard from '../components/layer/NextCard';
import Container from '../components/Container';

const description =
  "Your trust layer decides who can reach your Envoy and what they may do. Other people's Envoys only see free or busy. Nobody books you without your permission.";

export const metadata: Metadata = {
  title: 'Trust & Control',
  description,
  alternates: { canonical: 'https://askmyenvoy.com/trust-and-control' },
  openGraph: {
    title: 'Trust & Control | Ask My Envoy',
    description,
    url: 'https://askmyenvoy.com/trust-and-control',
    type: 'website',
    siteName: 'Ask My Envoy',
    locale: 'en_US',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy." }],
  },
  twitter: { card: 'summary_large_image', title: 'Trust & Control | Ask My Envoy', description, images: ['/og-card.png'] },
  robots: 'index, follow',
};

export default function TrustAndControlPage() {
  return (
    <div>
      <section className="section-y band-dark">
        <Container>
          <p className="text-label text-on-dark-muted">Product / Trust &amp; Control</p>
          <p className="eyebrow mt-4 text-on-dark-muted">Trust &amp; Control</p>
          <h1 className="text-page mt-4 max-w-4xl text-white">An Envoy should never know more than it needs to.</h1>
          <p className="mt-5 max-w-3xl text-body text-on-dark-muted">
            You control who gets access to your calendar and what they can do with it. Your own Envoy may need broader access to work for you. Someone else&apos;s Envoy only needs what&apos;s necessary to coordinate with you.
          </p>
          <p className="mt-6 text-label text-on-dark-muted">Who&apos;s asking · Your trusted list · Your rules</p>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container width="read">
          <h2 className="text-section text-ink-primary">Who&apos;s asking comes first.</h2>
          <p className="mt-4 max-w-3xl text-body text-copy-primary">
            Their agent doesn&apos;t need an account, an app or an Envoy of its own to reach yours. But your trust layer first asks who&apos;s asking. Depending on your settings, that means signing in to confirm who they are. If they aren&apos;t on your trusted list yet, they send a request, and you decide.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            <li className="card-light">Who&apos;s asking?</li>
            <li className="card-light">On your trusted list?</li>
            <li className="card-light">Yes: they can book. No: they send a request, and you decide.</li>
          </ol>
        </Container>
      </section>

      <section className="section-y band-paper">
        <Container width="read">
          <h2 className="text-section text-center text-ink-primary">What each Envoy can access</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="card-light">
              <p className="font-mono text-label text-copy-primary">free / busy only</p>
              <h3 className="mt-3 font-display text-card text-ink-primary">If someone else&apos;s Envoy needs your availability</h3>
              <p className="mt-3 text-copy-primary">It can only access whether you are free or busy during the requested period. It cannot read your meeting titles, participants, descriptions, locations or any other event details in your calendar.</p>
            </article>
            <article className="card-featured">
              <p className="font-mono text-label text-ink-primary">full details, for you</p>
              <h3 className="mt-3 font-display text-card text-ink-primary">If it&apos;s your own Envoy</h3>
              <p className="mt-3 text-copy-primary">It can access the full details of your calendar, including meeting titles, participants, descriptions and other information it needs to manage your meetings on your behalf.</p>
            </article>
          </div>
          <p className="mt-8 text-center text-body text-copy-primary">In both cases, you decide who gets access and what they&apos;re allowed to do.</p>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container width="read" className="space-y-8">
          <h2 className="text-section text-ink-primary">Your network, your list</h2>
          {[
            [Users, 'Your network is a list you control.', 'Connections run one way or both ways.'],
            [KeyRound, 'Nobody books you without your permission.', 'Your Trust Center decides who can reach your Envoy and what they may do.'],
            [Bot, "Your agent can't go around it.", 'It asks your Envoy, and only after the trust connection is in place. It changes nothing without your yes.'],
            [Plug, 'Connect once.', 'Connect your calendar to your Envoy instead of to every app and agent that wants your time.'],
          ].map(([Icon, title, line]) => {
            const Glyph = Icon as typeof ShieldCheck;
            return (
              <div key={String(title)} className="flex gap-4">
                <Glyph className="h-10 w-10 shrink-0 text-action-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-card text-ink-primary">{title as string}</h3>
                  <p className="mt-1 text-copy-primary">{line as string}</p>
                </div>
              </div>
            );
          })}
          <p>
            <Link href="/privacy" className="font-semibold text-action-primary hover:underline">How we handle your data: Privacy Policy →</Link>
          </p>
        </Container>
      </section>

      <NextCard href="/developer" title="Developers" line="Two MCP servers." />
      <ClosingCta />
    </div>
  );
}
