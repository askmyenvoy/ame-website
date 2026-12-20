import type { Metadata } from 'next';
import { User } from 'lucide-react';
import ContactButton from '../components/ContactButton';
import Container from '../components/Container';

export const metadata: Metadata = {
  title: 'For builders',
  description: 'Your platform brings people together. One Envoy books the meeting.',
  alternates: { canonical: 'https://askmyenvoy.com/builders' },
  openGraph: {
    title: 'For builders | Ask My Envoy',
    description: 'Your platform brings people together. One Envoy books the meeting.',
    url: 'https://askmyenvoy.com/builders',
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
  robots: 'index, follow',
};

const calendarAsks = ['This platform', 'The next platform', 'And the next one'];

function MomentArrow() {
  return (
    <div className="flex items-center justify-center text-action-primary" aria-hidden="true">
      <span className="text-card lg:hidden">↓</span>
      <span className="hidden text-card lg:inline">→</span>
    </div>
  );
}

function PersonMark({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-lavender/25 text-action-primary">
        <User className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="text-label font-semibold text-ink-primary">{label}</span>
    </div>
  );
}

function BookedCard({ label }: { label: string }) {
  return (
    <div className="w-[132px] rounded-2xl bg-white px-3 py-3 text-ink-primary shadow-md">
      <p className="text-center text-label font-semibold">{label}</p>
      <div className="mt-3 rounded-lg border border-accent-green bg-accent-green/20 px-2 py-2 text-center">
        <p className="text-label font-semibold text-ink-primary">Booked</p>
      </div>
    </div>
  );
}

export default function DeveloperPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="section-y section-standard bg-white">
        <Container>
          <h1 className="page-title text-center text-ink-primary">For builders</h1>
          <p className="text-card mx-auto mt-6 max-w-3xl text-center text-ink-primary">
            Your platform brings people together. One Envoy books the meeting.
          </p>
          <p className="text-body mx-auto mt-4 max-w-2xl text-center text-copy-primary">
            Your users could connect their calendar to your platform. How many platforms will ask them to do that?
          </p>

          <div className="mt-12 flex flex-col gap-3 lg:flex-row lg:items-stretch">
            <article className="card-light flex flex-1 flex-col">
              <p className="eyebrow text-copy-muted">1 · The introduction</p>
              <h2 className="text-card mt-2 text-ink-primary">They agree to meet</h2>
              <div className="mt-8 flex items-start justify-center gap-3">
                <PersonMark label="Person A" />
                <span className="mt-6 h-px w-10 bg-action-primary" aria-hidden="true" />
                <PersonMark label="Person B" />
              </div>
              <p className="mt-2 text-center text-label text-action-primary">Your platform</p>
              <p className="text-body mt-8 text-copy-primary">
                Your platform brings two people together, and they agree to meet.
              </p>
            </article>

            <MomentArrow />

            <article className="flex flex-1 flex-col rounded-[20px] border border-emphasis-primary/30 bg-emphasis-primary/10 p-6 md:p-8">
              <p className="eyebrow text-emphasis-primary">2 · Where it breaks</p>
              <h2 className="text-card mt-2 text-ink-primary">The calendar gets connected again</h2>
              <ul className="mt-6 space-y-2">
                {calendarAsks.map((platform) => (
                  <li key={platform} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2">
                    <span className="whitespace-nowrap text-label text-copy-primary">{platform}</span>
                    <span className="whitespace-nowrap text-label font-semibold text-ink-primary">Connect your calendar</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-center text-label text-copy-primary">How many times?</p>
              <p className="text-body mt-6 text-copy-primary">
                Each platform that brings people together can ask for the calendar. Your users pay that cost again and again.
              </p>
            </article>

            <MomentArrow />

            <article className="card-dark flex flex-1 flex-col">
              <p className="eyebrow text-accent-lavender">3 · The handoff</p>
              <h2 className="text-card mt-2 text-white">One Envoy books it</h2>
              <p className="mt-6 text-center text-label font-semibold text-on-dark-muted">Person A&apos;s Envoy</p>
              <div className="mt-3 flex justify-center gap-3">
                <BookedCard label="Person A" />
                <BookedCard label="Person B" />
              </div>
              <p className="mt-3 text-center text-label text-on-dark-muted">Person B does not need an Envoy.</p>
              <p className="text-body mt-6 text-on-dark-body">
                Person A&apos;s Envoy books the meeting under Person A&apos;s rules. Neither calendar is shared.
              </p>
            </article>
          </div>

          <p className="text-body mx-auto mt-8 max-w-3xl text-center text-copy-primary">
            For platforms that connect people so they can talk, connect founders and investors so they can get on a call, or match an opportunity to a demand, with a person still in the loop.
          </p>
        </Container>
      </section>

      <section className="section-y section-standard bg-surface-soft">
        <Container>
          <h2 className="text-section text-center text-ink-primary">What changes</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="card-light">
              <p className="eyebrow text-action-primary">For your users</p>
              <h3 className="text-card mt-2 text-ink-primary">One connection</h3>
              <p className="text-body mt-3 text-copy-primary">
                They connect their calendar once, to their Envoy. They do not share it again with every platform that brings people together.
              </p>
            </article>
            <article className="card-light">
              <p className="eyebrow text-action-primary">For you</p>
              <h3 className="text-card mt-2 text-ink-primary">Stay on your core feature</h3>
              <p className="text-body mt-3 text-copy-primary">
                Your platform brings people together. The coordination after they agree to meet does not have to be one of your features.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="section-y section-standard bg-white">
        <Container className="text-center">
          <h2 className="text-section text-ink-primary">Want this in your platform?</h2>
          <p className="text-body mt-3 text-copy-primary">Tell us how your platform brings people together.</p>
          <div className="mt-6">
            <ContactButton size="large">Get in touch</ContactButton>
          </div>
        </Container>
      </section>
    </div>
  );
}
