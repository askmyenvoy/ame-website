import type { Metadata } from 'next';
import {
  CheckCircleIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import HomeAgenticDiagram from './components/HomeAgenticDiagram';
import LoginButton from './components/LoginButton';

const pageTitle = 'Ask My Envoy: the agentic layer between calendars';
const pageDescription =
  'Your Envoy is the agentic layer between calendars: a smart API that answers for you under your rules. Agents meet without anyone sharing a calendar.';

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: 'https://askmyenvoy.com/',
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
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
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/og-card.png'],
  },
  robots: 'index, follow',
};

const textColumn = 'mx-auto max-w-3xl';

const linkClassName =
  'text-base font-semibold text-action-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base';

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

const apiPoints = [
  'Understands the request',
  "Checks who's asking",
  'Books under your rules',
];

const waysIn: Array<{
  title: string;
  body: string;
  address?: string;
  href: string;
  link: string;
}> = [
  {
    title: 'Your agent',
    body: 'Ask your agent to book a meeting. It asks your Envoy through Connect.',
    address: 'https://connect.askmyenvoy.com/mcp',
    href: '/connect',
    link: 'Connect your agent',
  },
  {
    title: "Other people's agents",
    body: 'Publish your public Envoy card and share it by link, QR code or handle. Their agent can book a meeting with you through it.',
    href: '/how-can-an-ai-agent-book-a-meeting-with-you',
    link: 'How it works for them',
  },
  {
    title: 'You, in the app',
    body: 'Ask your Envoy directly. Same Envoy, same rules.',
    href: '/how-it-works',
    link: 'How it works',
  },
];

const steps = [
  "A request reaches your Envoy, from your agent, someone else's agent or you.",
  "Your Envoy checks who's asking and applies your rules.",
  'The meeting is booked. Neither calendar is shared.',
];

function CtaRow({ offset }: { offset: 'base' | 'soft' }) {
  const ringOffset =
    offset === 'base'
      ? 'focus-visible:ring-offset-surface-base'
      : 'focus-visible:ring-offset-surface-soft';
  const focus = `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 ${ringOffset}`;

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-3 md:flex-row md:gap-4">
      <Link
        href="/connect"
        className={`inline-flex w-full items-center justify-center rounded-md bg-action-primary px-8 py-4 button-text text-copy-inverse transition-colors hover:bg-action-hover md:w-auto ${focus}`}
      >
        Connect your agent
      </Link>
      <LoginButton size="large" variant="light" className={`w-full md:w-auto ${focus}`}>
        Get my Envoy
      </LoginButton>
    </div>
  );
}

function StepNumber({ n }: { n: number }) {
  return (
    <div className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
      {n}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="section-hero-main bg-surface-base !py-10 md:!py-24">
        <div className="container-5xl">
          <div className="text-center">
            <h1 className="hero-heading text-balance text-ink-primary">
              The agentic layer between calendars.
            </h1>
            <p className={`${textColumn} mt-5 text-lead`}>
              Your Envoy is an agentic layer between calendars: a smart API, made of an AI agent and MCP servers, that answers for you under your rules.
            </p>
            <CtaRow offset="base" />
            <p className="mt-4 text-center text-meta text-copy-primary">
              Your first 5 completed bookings are free. No credit card required.
            </p>
            <div className="mt-9 md:mt-14">
              <HomeAgenticDiagram />
            </div>
          </div>
        </div>
      </section>

      <section className="section-standard w-full border-t border-line-default bg-surface-soft">
        <div className="container-4xl">
          <div className="text-center">
            <h2 className="section-heading text-balance text-ink-primary">
              Agents are multiplying. Your calendar can&apos;t be handed to all of them.
            </h2>
            <p className={`${textColumn} mt-8 text-body text-copy-primary`}>
              Two agents can agree a time if they trade calendars. That&apos;s the wrong way: every agent ends up holding a calendar. The right way is a layer in between.
            </p>
            <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-action-primary bg-surface-base px-6 py-7 md:px-10">
              <p className="item-heading text-balance text-action-primary">
                Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-standard w-full border-t border-line-default bg-surface-base">
        <div className="container-4xl text-center">
          <h2 className="section-heading text-balance text-ink-primary">
            Think of it as a smart API between two calendars.
          </h2>
          <p className={`${textColumn} mt-8 text-body text-copy-primary`}>
            It isn&apos;t a plain endpoint. It&apos;s an AI agent with its own MCP servers that understands the request, checks who&apos;s asking, and books only what your rules allow. Neither calendar is ever shared.
          </p>
          <ul className="mt-8 flex flex-col items-center gap-3 md:flex-row md:flex-wrap md:justify-center">
            {apiPoints.map((point, index) => (
              <li key={point} className="text-body font-semibold text-ink-primary md:flex md:items-center">
                {index > 0 ? (
                  <span className="hidden px-3 font-normal text-copy-primary md:inline" aria-hidden="true">
                    ·
                  </span>
                ) : null}
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/developer" className="text-meta font-semibold text-action-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base">
              For developers
            </Link>
          </p>
        </div>
      </section>

      <section className="section-standard w-full border-t border-line-default bg-surface-soft">
        <div className="container-5xl">
          <h2 className="section-heading text-center text-ink-primary">
            Three ways to reach an Envoy.
          </h2>
          <div className="mt-12 grid-three">
            {waysIn.map((card) => (
              <article
                key={card.title}
                className="flex h-full flex-col rounded-2xl border border-line-default bg-surface-base p-6 text-left md:p-7"
              >
                <h3 className="item-heading text-ink-primary">{card.title}</h3>
                <p className="text-body mt-3 text-copy-primary">{card.body}</p>
                {card.address ? (
                  <p className="mt-4 min-w-0">
                    <code className="inline-block max-w-full break-all rounded bg-surface-soft px-1.5 py-0.5 font-mono text-[13px] leading-relaxed text-ink-primary">
                      {card.address}
                    </code>
                  </p>
                ) : null}
                <Link href={card.href} className={`mt-auto pt-5 ${linkClassName}`}>
                  {card.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-loose w-full border-t border-line-default bg-surface-base">
        <div className="container-4xl">
          <div className="text-center">
            <p className="text-meta font-semibold uppercase tracking-[0.08em] text-action-primary">
              Trust &amp; Control
            </p>
            <h2 className="section-heading mt-4 text-balance text-ink-primary">
              Your calendar sits behind your trust layer.
            </h2>
            <p className={`${textColumn} mt-6 text-lead`}>
              Their agent doesn&apos;t need an account, an app or an Envoy of its own to reach yours. But your trust layer first asks who&apos;s asking. Depending on your settings, that means signing in to confirm who they are. If they aren&apos;t on your trusted list yet, they send a request, and you decide.
            </p>
            <p className="mt-8">
              <Link href="/trust-and-control" className={linkClassName}>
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

      <section className="section-standard w-full border-t border-line-default bg-surface-soft">
        <div className="container-4xl">
          <h2 className="section-heading text-center text-ink-primary">
            How it works
          </h2>

          <div className="relative mt-14 hidden md:block">
            <div className="absolute left-[16.666%] right-[16.666%] top-5 border-t border-line-default" aria-hidden="true" />
            <ol className="relative grid grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <li key={step}>
                  <div className="text-center">
                    <StepNumber n={index + 1} />
                  </div>
                  <p className="item-heading mx-auto mt-5 max-w-[300px] text-center text-ink-primary">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <ol className="relative mt-8 md:hidden">
            <div className="absolute bottom-0 left-4 top-5 border-l border-line-default" aria-hidden="true" />
            <div className="space-y-6">
              {steps.map((step, index) => (
                <li key={step} className="relative flex items-start gap-5">
                  <StepNumber n={index + 1} />
                  <p className="item-heading pt-1 text-ink-primary">
                    {step}
                  </p>
                </li>
              ))}
            </div>
          </ol>
        </div>
      </section>

      <section className="section-standard w-full border-t border-line-default bg-surface-base">
        <div className="container-4xl text-center">
          <h2 className="section-heading text-ink-primary">
            Get your Envoy.
          </h2>
          <p className={`${textColumn} mt-5 text-lead`}>
            The trusted coordination layer between your agent and your network.
          </p>
          <CtaRow offset="base" />
        </div>
      </section>
    </div>
  );
}
