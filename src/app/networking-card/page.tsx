import type { Metadata } from 'next';
import ClosingCta from '../components/layer/ClosingCta';
import NextCard from '../components/layer/NextCard';
import Container from '../components/Container';

const description = 'Met someone? Let your agents handle the follow-up.';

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

export default function NetworkingCardPage() {
  return (
    <div>
      <section className="section-y bg-white">
        <Container>
          <h1 className="page-title text-center text-ink-primary">Networking Card</h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-card text-ink-primary">
            Met someone? Let your agents handle the follow-up.
          </p>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <h2 className="text-section text-center text-ink-primary">Made for the moment you meet.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-body text-copy-primary">
            You met someone, you want a follow-up, and you give the card to your agent.
          </p>
        </Container>
      </section>

      <NextCard href="/envoy-card" title="Envoy Card" line="Your public invitation to connect and book a meeting." />
      <ClosingCta />
    </div>
  );
}
