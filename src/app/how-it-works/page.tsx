import type { Metadata } from 'next';
import Link from 'next/link';
import LoginButton from '../components/LoginButton';
import ClosingCta from '../components/layer/ClosingCta';
import Container from '../components/Container';

const description =
  'A request comes in, from you, from your agent, or from someone else\'s agent. Your Trust Center is the guardian of your calendar. If it allows, the meeting is booked.';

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

const steps = [
  {
    title: 'A request comes in.',
    line: "From you, from your agent, from someone you know, from someone you don't, from someone else's agent, or from an agentic platform.",
    featured: false,
  },
  {
    title: 'Your Trust Center checks whether it is allowed.',
    line: 'It is the guardian of your calendar. If someone asks for access, your Envoy reviews the request with you.',
    featured: false,
  },
  {
    title: 'The meeting is booked.',
    line: 'No back-and-forth, and no micromanaging your agent.',
    featured: true,
  },
] as const;

function StepArrow() {
  return (
    <div aria-hidden="true" className="flex h-10 w-full shrink-0 items-center justify-center text-action-primary md:h-auto md:w-10">
      <svg className="h-7 w-3 md:hidden" viewBox="0 0 12 28" fill="none">
        <path d="M6 0v14" stroke="currentColor" strokeWidth="2" />
        <path d="M1 14l5 12 5-12" fill="currentColor" />
      </svg>
      <svg className="hidden h-3 w-7 md:block" viewBox="0 0 28 12" fill="none">
        <path d="M0 6h14" stroke="currentColor" strokeWidth="2" />
        <path d="M14 1l12 5-12 5" fill="currentColor" />
      </svg>
    </div>
  );
}

const detailLinks = [
  ['/trust-center', 'Trust Center', 'Manage who can reach you, what you share, and who you trust.'],
  ['/connect', 'Connect your agent', 'Connect your agent in a few minutes.'],
  ['/envoy-card', 'Envoy Card', 'Your public invitation to connect and book a meeting.'],
  ['/networking-card', 'Networking Card', 'Met someone? Let your agents handle the follow-up.'],
  ['/builders', 'For builders', 'Your platform brings people together. One Envoy books the meeting.'],
] as const;

export default function HowItWorksPage() {
  return (
    <div>
      <section className="section-y bg-white">
        <Container>
          <h1 className="page-title text-center text-ink-primary">How it works</h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-card text-ink-primary">
            A request comes in, from you, from your agent, or from someone else&apos;s agent. Your Trust Center is the guardian of your calendar. If it allows, the meeting is booked.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/connect" className="btn-primary text-label">Connect your agent</Link>
            <LoginButton variant="secondary" className="!h-[52px] !rounded-xl">
              Get my Envoy
            </LoginButton>
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container>
          <h2 className="text-section text-center text-ink-primary">From request to booked.</h2>
          <ol className="mt-8 flex list-none flex-col p-0 md:flex-row md:items-stretch">
            {steps.map((step, index) => (
              <li key={step.title} className="flex min-w-0 flex-col md:contents">
                <div className={`${step.featured ? 'card-featured' : 'card-light'} md:min-w-0 md:flex-1`}>
                  <p className="font-display text-card text-ink-primary">{step.title}</p>
                  <p className="mt-2 text-copy-primary">{step.line}</p>
                </div>
                {index < steps.length - 1 ? <StepArrow /> : null}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-y band-paper">
        <Container>
          <h2 className="text-section text-center text-ink-primary">The same path, from each place a request can start.</h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body text-copy-primary">
            A platform is another place the same request can come from.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {detailLinks.map(([href, title, line]) => (
              <Link key={href} href={href} className="card-light block transition duration-200 ease-out hover:scale-[1.03] hover:shadow-lg focus-ring">
                <span className="block font-display text-card text-ink-primary">{title}</span>
                <span className="mt-2 block text-copy-primary">{line}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCta />
    </div>
  );
}
