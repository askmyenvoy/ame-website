import type { Metadata } from 'next';
import {
  CheckCircleIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import Image from 'next/image';
import Link from 'next/link';
import LoginButton from './components/LoginButton';

export const metadata: Metadata = {
  title: {
    absolute: 'Ask My Envoy: trusted coordination for your agent',
  },
  description:
    "Your agent can see when you're free, not when others are. Your Envoy coordinates with your network through each person's Trust Center. Connect your agent.",
  alternates: {
    canonical: 'https://askmyenvoy.com/',
  },
  openGraph: {
    title: 'Ask My Envoy: trusted coordination for your agent',
    description:
      "Your agent can see when you're free, not when others are. Your Envoy coordinates with your network through each person's Trust Center. Connect your agent.",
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
  robots: 'index, follow',
};

export default function Home() {
  const textColumn = 'mx-auto max-w-3xl';

  const trustRows = [
    {
      icon: ShieldCheckIcon,
      title: 'Access lives in their Trust Center.',
      body: 'Each person connects their calendar and controls who can coordinate with it. By default, only invited contacts.',
    },
    {
      icon: CheckCircleIcon,
      title: 'They decide whom to approve.',
      body: 'When your Envoy asks for access, they get a request and choose whether to approve it.',
    },
    {
      icon: UserIcon,
      title: "They don't need an Envoy of their own.",
      body: "A calendar and a Trust Center are enough for your Envoy to coordinate with them, once they've approved it.",
    },
    {
      icon: LockClosedIcon,
      title: "Your agent doesn't see their calendar.",
      body: 'It asks your Envoy. Your Envoy goes through their Trust Center.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-hero-main bg-surface-base !py-10 md:!py-24">
        <div className="container-5xl">
          <div className="text-center">
            <h1 className="hero-heading text-ink-primary">
              The trusted coordination layer between your agent and your network.
            </h1>
            <p className={`${textColumn} mt-5 text-lead`}>
              Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4">
              <Link
                href="/connect"
                className="inline-flex w-full items-center justify-center rounded-md bg-action-primary px-8 py-4 button-text text-copy-inverse transition-colors hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base md:w-auto"
              >
                Connect your agent
              </Link>
              <LoginButton
                size="large"
                variant="light"
                className="w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base md:w-auto"
              >
                Get my Envoy
              </LoginButton>
            </div>
            <p className="mt-4 text-center text-meta text-copy-primary">
              Your first 5 completed bookings are free. No credit card required.
            </p>
            <div className="mt-9 md:mt-14">
              <Image
                src="/assets/images/homepage/ame-hero.svg"
                alt="Your agent asks Your Envoy to book a meeting with Alex and Sam. Your Envoy reaches each person's calendar through their own Trust Center."
                width={720}
                height={500}
                className="mx-auto h-auto w-full max-w-[640px]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* The bottleneck */}
      <section className="section-standard w-full border-t border-line-default bg-surface-soft">
        <div className="container-4xl">
          <div className="text-center">
            <h2 className="section-heading text-balance text-ink-primary">
              You already ask your agent to do most things. Scheduling is where it gets stuck.
            </h2>
            <div className={`${textColumn} mt-8 text-body text-copy-primary`}>
              <p>
                To book a meeting, your agent needs to know when the other people are free. They won&apos;t connect their calendar to every agent that asks, and they shouldn&apos;t have to.
              </p>
              <p className="mt-5">
                So you&apos;re back to email threads, links and &ldquo;does Tuesday work?&rdquo;, one person at a time.
              </p>
              <p className="item-heading mt-8 text-ink-primary">
                <span>That&apos;s the bottleneck. </span>
                <span className="text-action-primary">Ask My Envoy removes it.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-standard w-full border-t border-line-default bg-surface-base">
        <div className="container-4xl">
          <h2 className="section-heading text-center text-ink-primary">
            How it works
          </h2>

          <div className="relative mt-14 hidden md:block">
            <div className="absolute left-[16.666%] right-[16.666%] top-5 border-t border-line-default" aria-hidden="true" />
            <div className="relative grid grid-cols-3 gap-8">
              <div>
                <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  1
                </div>
                <p className="item-heading mx-auto mt-5 max-w-[300px] text-center text-ink-primary">
                  Ask your agent to book a meeting.
                </p>
              </div>
              <div>
                <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  2
                </div>
                <p className="item-heading mx-auto mt-5 max-w-[300px] text-center text-ink-primary">
                  Your Envoy coordinates with each person through their Trust Center.
                </p>
              </div>
              <div>
                <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  3
                </div>
                <p className="item-heading mx-auto mt-5 max-w-[300px] text-center text-ink-primary">
                  The meeting lands in your calendar.
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-8 md:hidden">
            <div className="absolute bottom-0 left-4 top-5 border-l border-line-default" aria-hidden="true" />
            <div className="space-y-6">
              <div className="relative flex items-start gap-5">
                <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  1
                </div>
                <p className="item-heading pt-1 text-ink-primary">
                  Ask your agent to book a meeting.
                </p>
              </div>
              <div className="relative flex items-start gap-5">
                <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  2
                </div>
                <p className="item-heading pt-1 text-ink-primary">
                  Your Envoy coordinates with each person through their Trust Center.
                </p>
              </div>
              <div className="relative flex items-start gap-5">
                <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  3
                </div>
                <p className="item-heading pt-1 text-ink-primary">
                  The meeting lands in your calendar.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-body text-copy-primary md:mt-14">
            <p>Or use your Envoy directly in the app. Same Envoy, same rules.</p>
            <p className="mt-5">
              Share your public Envoy card so other people&apos;s agents can book a meeting with you through your Envoy.
            </p>
            <LoginButton
              variant="text"
              className="mt-2 p-0 text-action-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft"
            >
              Get my Envoy →
            </LoginButton>
          </div>
        </div>
      </section>

      {/* Trust & Control */}
      <section className="section-loose w-full bg-surface-soft">
        <div className="container-4xl">
          <div className="text-center">
            <p className="text-meta font-semibold uppercase tracking-[0.08em] text-action-primary">
              Trust &amp; Control
            </p>
            <h2 className="section-heading mt-4 text-ink-primary">
              Each person owns access to their calendar.
            </h2>
            <p className={`${textColumn} mt-6 text-lead`}>
              Your agent doesn&apos;t see their calendar. It goes through your Envoy, and your Envoy goes through their Trust Center.
            </p>
            <p className="mt-8">
              <Link
                href="/trust-and-control"
                className="text-base font-semibold text-action-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
              >
                Read more about Trust &amp; Control →
              </Link>
            </p>
          </div>

          <div className="mt-12 w-full divide-y divide-line-default border-y border-line-default text-left">
            {trustRows.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.title} className="flex items-start gap-4 py-7 md:gap-6 md:py-9">
                  <Icon className="h-7 w-7 shrink-0 text-action-primary" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="item-heading text-ink-primary">
                      {row.title}
                    </p>
                    <p className="text-body mt-2 text-copy-primary">
                      {row.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section-standard w-full border-t border-line-default bg-surface-base">
        <div className="container-4xl text-center">
          <p className="text-meta font-semibold uppercase tracking-[0.08em] text-action-primary">
            Who it&apos;s for
          </p>
          <h2 className="section-heading mt-4 text-ink-primary">
            Built for people who work through their AI agent first.
          </h2>
          <p className={`${textColumn} mt-5 text-lead`}>
            You&apos;d rather say &ldquo;book it&rdquo; than open another app.
          </p>
          <p className="mt-8 text-meta text-copy-primary">
            Works with Google Calendar and Microsoft Outlook.
          </p>
        </div>
      </section>

      {/* Closing */}
      <section className="section-standard w-full border-t border-line-default bg-surface-soft">
        <div className="container-4xl text-center">
          <h2 className="section-heading text-ink-primary">
            Ask your agent to book a meeting.
          </h2>
          <Link
            href="/connect"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-action-primary px-8 py-4 button-text text-copy-inverse transition-colors hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
          >
            Connect your agent
          </Link>
        </div>
      </section>
    </div>
  );
}
