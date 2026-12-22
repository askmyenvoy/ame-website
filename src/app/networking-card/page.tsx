import type { Metadata } from 'next';
import StartChoice from '../components/layer/StartChoice';
import Container from '../components/Container';

const description = 'Met someone? Their agent reaches you to book the follow-up.';

export const metadata: Metadata = {
  title: 'Networking Card',
  description,
  alternates: { canonical: 'https://askmyenvoy.com/networking-card' },
  openGraph: {
    title: 'Networking Card | Ask My Envoy',
    description,
    url: 'https://askmyenvoy.com/networking-card',
    type: 'website',
    siteName: 'Ask My Envoy',
    locale: 'en_US',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy." }],
  },
  twitter: { card: 'summary_large_image', title: 'Networking Card | Ask My Envoy', description, images: ['/og-card.png'] },
  robots: 'index, follow',
};

function NetworkingCardPreview() {
  return (
    <figure
      className="mx-auto w-full max-w-[340px]"
      aria-label="Illustration of a Networking Card for Eric Chevallet, with a closed Meet via my Envoy prompt."
    >
      <div className="rounded-[36px] border border-line-default bg-surface-soft p-3 shadow-sm">
        <div className="rounded-[28px] border border-line-default bg-white px-5 py-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-action-primary font-display text-card font-semibold text-white">
            EC
          </div>
          <p className="mt-4 font-display text-card font-semibold text-ink-primary">Eric Chevallet</p>
          <p className="mt-1 text-label text-copy-primary">Founder & CEO, Ask My Envoy</p>
          <p className="mt-1 text-label text-copy-muted">New York / Paris</p>
          <div className="mt-4 flex justify-center gap-2">
            <span className="rounded-full border border-line-default bg-surface-soft px-3 py-1 text-label text-ink-primary">LinkedIn</span>
            <span className="rounded-full border border-line-default bg-surface-soft px-3 py-1 text-label text-ink-primary">Save contact</span>
          </div>
          <div className="mt-5 rounded-[20px] border border-line-default bg-surface-soft p-4 text-left">
            <p className="font-display text-label font-semibold text-ink-primary">Meet via my Envoy</p>
            <p className="mt-2 text-label text-copy-primary">
              Copy this into your agent to find a time with my Envoy. No calendar shared, no back-and-forth.
            </p>
            <p className="mt-4 rounded-xl bg-action-primary px-3 py-2 text-center text-label font-semibold text-white">
              Copy prompt for your agent
            </p>
            <p className="mt-3 inline-flex rounded-lg border border-line-default bg-white px-2 py-1 font-mono text-label text-ink-primary">
              MCP URL
            </p>
            <p className="mt-3 text-label font-semibold text-action-primary">Preview prompt</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center">
        <p className="font-display text-label font-semibold text-ink-primary">Ask My Envoy</p>
        <p className="mt-1 text-label text-copy-primary">Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.</p>
      </figcaption>
    </figure>
  );
}

export default function NetworkingCardPage() {
  return (
    <div>
      <section className="section-y bg-white">
        <Container>
          <h1 className="page-title text-center text-ink-primary">Networking Card</h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-card text-ink-primary">
            Met someone? Their agent reaches you to book the follow-up.
          </p>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-section text-ink-primary">Made for the moment you meet.</h2>
            <p className="mt-6 max-w-xl text-body text-copy-primary">
              You met someone and want a follow-up. Their agent reaches you, and your Envoy books the meeting.
            </p>
          </div>
          <NetworkingCardPreview />
        </Container>
      </section>

      <StartChoice />
    </div>
  );
}
