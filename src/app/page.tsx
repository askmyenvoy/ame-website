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
  title: 'AI Meeting Coordination Software | Ask My Envoy',
  description:
    'Ask My Envoy is AI meeting coordination software that handles the back-and-forth across calendars, participants and organizations so you don’t have to.',
  alternates: {
    canonical: 'https://askmyenvoy.com/',
  },
  robots: 'index, follow',
};

export default function Home() {
  const innerWidths = {
    heading: 'mx-auto max-w-3xl',
    body: 'mx-auto max-w-2xl',
    row: 'mx-auto w-full max-w-3xl',
  };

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
        <div className="container-4xl">
          <div className="text-center">
            <h1 className={`${innerWidths.heading} text-balance text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-ink-primary md:text-[44px] md:leading-[1.12]`}>
              The trusted coordination layer between your agent and your network.
            </h1>
            <p className={`${innerWidths.body} mt-5 text-[18px] leading-[1.6] text-copy-primary md:text-[22px] md:leading-[1.55]`}>
              Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.
            </p>
            <div className={`${innerWidths.row} mt-8 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4`}>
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
            <p className="mt-4 text-center text-sm leading-[1.5] text-copy-primary">
              Your first 5 completed bookings are free. No credit card required.
            </p>
            <div className="mt-9 md:mt-14">
              <Image
                src="/assets/images/homepage/hero-one-envoy.png"
                alt="Your agent asks Your Envoy to book a meeting with Alex and Sam. Your Envoy reaches each person's calendar through their own Trust Center."
                width={720}
                height={500}
                className="mx-auto h-auto w-full max-w-3xl"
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
            <h2 className={`${innerWidths.heading} text-balance text-[28px] font-bold leading-[1.2] text-ink-primary md:text-[32px]`}>
              You already ask your agent to do most things. Scheduling is where it gets stuck.
            </h2>
            <div className={`${innerWidths.body} mt-8 text-[17px] leading-[1.65] text-copy-primary md:text-[18px] md:leading-[1.7]`}>
              <p>
                To book a meeting, your agent needs to know when the other people are free. They won&apos;t connect their calendar to every agent that asks, and they shouldn&apos;t have to.
              </p>
              <p className="mt-5">
                So you&apos;re back to email threads, links and &ldquo;does Tuesday work?&rdquo;, one person at a time.
              </p>
              <p className="mt-8 text-[20px] font-semibold leading-[1.35] text-ink-primary md:text-[22px]">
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
          <h2 className="text-center text-[28px] font-bold leading-[1.2] text-ink-primary md:text-[36px]">
            How it works
          </h2>

          <div className="relative mt-14 hidden md:block">
            <div className="absolute left-[16.666%] right-[16.666%] top-5 border-t border-line-default" aria-hidden="true" />
            <div className="relative grid grid-cols-3 gap-8">
              <div>
                <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  1
                </div>
                <p className="mx-auto mt-5 max-w-[300px] text-center text-[22px] font-semibold leading-[1.35] text-ink-primary">
                  Ask your agent to book a meeting.
                </p>
              </div>
              <div>
                <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  2
                </div>
                <p className="mx-auto mt-5 max-w-[300px] text-center text-[22px] font-semibold leading-[1.35] text-ink-primary">
                  Your Envoy coordinates with each person through their Trust Center.
                </p>
              </div>
              <div>
                <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  3
                </div>
                <p className="mx-auto mt-5 max-w-[300px] text-center text-[22px] font-semibold leading-[1.35] text-ink-primary">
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
                <p className="pt-1 text-[20px] font-semibold leading-[1.35] text-ink-primary">
                  Ask your agent to book a meeting.
                </p>
              </div>
              <div className="relative flex items-start gap-5">
                <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  2
                </div>
                <p className="pt-1 text-[20px] font-semibold leading-[1.35] text-ink-primary">
                  Your Envoy coordinates with each person through their Trust Center.
                </p>
              </div>
              <div className="relative flex items-start gap-5">
                <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                  3
                </div>
                <p className="pt-1 text-[20px] font-semibold leading-[1.35] text-ink-primary">
                  The meeting lands in your calendar.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center text-[18px] leading-[1.6] text-copy-primary md:mt-14">
            <p>Or use your Envoy directly in the app. Same Envoy, same rules.</p>
            <LoginButton
              variant="text"
              className="mt-2 p-0 text-[18px] font-semibold leading-[1.6] text-action-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft"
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
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-action-primary">
              Trust &amp; Control
            </p>
            <h2 className={`${innerWidths.body} mt-4 text-[30px] font-bold leading-[1.2] text-ink-primary md:text-[40px]`}>
              Each person owns access to their calendar.
            </h2>
            <p className={`${innerWidths.body} mt-6 text-[17px] leading-[1.65] text-copy-primary md:text-[18px] md:leading-[1.7]`}>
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

          <div className="mx-auto mt-12 w-full max-w-3xl divide-y divide-line-default border-y border-line-default text-left">
            {trustRows.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.title} className="flex items-start gap-4 py-7 md:gap-6 md:py-9">
                  <Icon className="h-7 w-7 shrink-0 text-action-primary" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="text-[19px] font-semibold leading-[1.35] text-ink-primary md:text-[22px]">
                      {row.title}
                    </p>
                    <p className="mt-2 max-w-[520px] text-[16px] leading-[1.65] text-copy-primary md:text-[17px]">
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
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-action-primary">
            Who it&apos;s for
          </p>
          <h2 className={`${innerWidths.heading} mt-4 text-[26px] font-bold leading-[1.2] text-ink-primary md:text-[36px]`}>
            Built for people who work through their AI agent first.
          </h2>
          <p className={`${innerWidths.heading} mt-5 text-[18px] leading-[1.6] text-copy-primary`}>
            You&apos;d rather say &ldquo;book it&rdquo; than open another app.
          </p>
          <p className="mt-8 text-sm leading-[1.5] text-copy-primary">
            Works with Google Calendar and Microsoft Outlook.
          </p>
        </div>
      </section>

      {/* Closing */}
      <section className="section-standard w-full border-t border-line-default bg-surface-soft">
        <div className="container-4xl text-center">
          <h2 className={`${innerWidths.heading} text-[30px] font-bold leading-[1.2] text-ink-primary md:text-[38px]`}>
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
