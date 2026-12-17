import type { Metadata } from 'next';
import ClosingCta from '../components/layer/ClosingCta';
import Container from '../components/Container';

type Milestone = {
  period: string;
  isoDate: string;
  title: string;
  paragraphs: string[];
};

const milestones: Milestone[] = [
  {
    period: 'October 2025',
    isoDate: '2025-10',
    title: 'The first Envoy proof of concept',
    paragraphs: [
      'After several months of experimentation, meeting coordination became a product in its own right. The first Envoy could work across multiple calendars, combine availability and carry a scheduling conversation far enough to coordinate a real meeting.',
      'It was still a proof of concept, but it established the core idea: instead of sending a booking link or exchanging availability by email, an Envoy could coordinate the meeting on someone\'s behalf.',
    ],
  },
  {
    period: 'December 2025',
    isoDate: '2025-12',
    title: 'A new engine for a new product',
    paragraphs: [
      'As the scheduling conversations became richer, the original calendar agent reached its limits. The original architecture became increasingly difficult to extend reliably as scheduling conversations grew more complex.',
      'The scheduling architecture was rebuilt from the ground up, creating the first version of what became Ask My Envoy\'s meeting scheduling engine. That architectural shift also marked the beginning of the transition from TsunAImi to a product focused specifically on meeting coordination.',
    ],
  },
  {
    period: 'April 2026',
    isoDate: '2026-04',
    title: 'A purpose-built meeting coordination engine',
    paragraphs: [
      'The new architecture matured into a dedicated coordination engine. The Envoy could capture several constraints from a single request, understand corrections across a conversation, reason about dates and times, coordinate availability and handle different meeting operations within the same coordination flow.',
      'Natural language remained the interface, but scheduling decisions increasingly relied on structured, deterministic platform logic rather than leaving the coordination itself to the language model.',
    ],
  },
  {
    period: 'June 2026',
    isoDate: '2026-06',
    title: 'Trust becomes part of coordination',
    paragraphs: [
      'Coordinating someone\'s time requires more than access to a calendar. The platform introduced a dedicated Trust & Control layer to determine who can reach an Envoy, when identity is required and what someone is allowed to do.',
      'Owners could choose how open their Envoy should be, invite specific people and approve access requests. Scheduling and managing an existing meeting could also require different levels of permission, establishing trust as part of the coordination architecture rather than an afterthought.',
    ],
  },
  {
    period: 'July 2026',
    isoDate: '2026-07',
    title: 'Meeting management takes shape',
    paragraphs: [
      'The coordination engine expanded beyond creating new meetings. Cancellation and rescheduling were brought into the same underlying architecture for identifying meetings, resolving ambiguity, understanding time references and maintaining context across a conversation.',
      'This laid the foundation for an Envoy that can manage the lifecycle of a meeting rather than treating every interaction as a new booking request.',
    ],
  },
  {
    period: 'August 2026',
    isoDate: '2026-08',
    title: 'Ready for customers',
    paragraphs: [
      'Ask My Envoy moved from product development into commercial use. Subscription management, per-Envoy pricing, seat management, billing, tax handling and automated activation were integrated into the platform, allowing individuals and organizations to subscribe and deploy Envoys through a self-service flow.',
      'At the same time, the website, onboarding and product experience were aligned around Ask My Envoy as the public product, creating the foundation for a broader commercial push.',
    ],
  },
  {
    period: 'September 2026',
    isoDate: '2026-09',
    title: 'Taking part without an Envoy',
    paragraphs: [
      'Coordination only works if the people on the other side can take part easily. Anyone could now connect their calendar and decide in their Trust Center who may coordinate with them, without getting an Envoy of their own.',
      'Getting started was reorganized around that choice: get your own Envoy, or simply let others coordinate with you. The network around each Envoy became as important as the Envoy itself.',
    ],
  },
  {
    period: 'October 2026',
    isoDate: '2026-10',
    title: 'Trust on both sides',
    paragraphs: [
      'Trust became two-sided. When an owner asked their Envoy to book with someone new, that person had to agree in their Trust Center before any coordination happened. Owners could also connect a personal Google or Microsoft calendar, so their Envoy treated those busy times as theirs without ever inviting or writing to that calendar.',
      'Pricing followed the same logic of paying for outcomes. Alongside the monthly plan, owners could pay only for completed bookings and add credit when they needed it.',
    ],
  },
  {
    period: 'November 2026',
    isoDate: '2026-11',
    title: 'Your agent can use your Envoy',
    paragraphs: [
      'Ask My Envoy opened up to the agents people already use. Owners could connect their own agent to their Envoy, sign in and choose what it may do. The agent could then ask the Envoy to coordinate a meeting under the same rules as in the app, and see the owner\'s network only as far as access allowed.',
      'That made Ask My Envoy the trusted coordination layer between your agent and your network. The agent doesn\'t need everyone\'s calendar. It asks the Envoy.',
    ],
  },
  {
    period: 'December 2026',
    isoDate: '2026-12',
    title: 'Setting up from your agent',
    paragraphs: [
      'The agent path extended to setup. When something was still missing, the agent could guide the owner to the right step, including connecting Google or Microsoft. It could also prepare invitations to the people the owner named, and nothing was sent until the owner reviewed the list and pressed Send.',
      'For someone who works through their agent first, much of getting an Envoy ready could now start from the conversation they were already having.',
    ],
  },
  {
    period: 'December 2026',
    isoDate: '2026-12',
    title: "Other people's agents can book through your Envoy",
    paragraphs: [
      "Owners could publish a public Envoy card and share it by link, QR code or handle. Someone else's agent could read the card and book a meeting through the Envoy, under the owner's rules, without an Envoy of its own and without ever seeing the calendar.",
    ],
  },
];

const milestonesDescription =
  'How Ask My Envoy grew from a scheduling prototype into the trusted coordination layer between your agent and your network.';

export const metadata: Metadata = {
  title: 'Milestones',
  description: milestonesDescription,
  openGraph: {
    title: 'Milestones | Ask My Envoy',
    description: milestonesDescription,
    url: 'https://askmyenvoy.com/milestones',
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
    description: milestonesDescription,
    images: ['/og-card.png'],
  },
  alternates: {
    canonical: 'https://askmyenvoy.com/milestones',
  },
  robots: 'index, follow',
};

export default function MilestonesPage() {
  return (
    <div className="min-h-screen">
      <section className="section-y band-dark">
        <Container>
          <div className="flow-md items-center text-center">
            <h1 className="text-page text-white">Building Ask My Envoy</h1>
            <div className="max-w-3xl text-on-dark-muted stack-sm">
              <p className="text-body">
                Ask My Envoy grew from an early multi-calendar scheduling experiment into a purpose-built platform for meeting coordination.
              </p>
              <p className="text-body">
                These are the milestones that changed what an Envoy can do.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-y section-standard bg-surface-soft">
        <Container width="read">
          <article className="mx-auto mb-14 max-w-4xl stack-sm text-body text-copy-primary">
            <p>
              The first working prototype dates back to June 2025, built on top of the TsunAImi platform. It already connected Google and Microsoft calendars through MCP and could coordinate a basic booking across multiple calendars.
            </p>
          </article>

          <div className="mx-auto max-w-4xl stack-xl">
            {milestones.map((milestone) => (
              <article key={milestone.title}>
                <time
                  dateTime={milestone.isoDate}
                  className="text-body font-semibold uppercase text-action-primary"
                >
                  {milestone.period}
                </time>
                <div className="mt-2 rounded-xl border border-line-default/70 bg-surface-base p-6 md:p-7">
                  <h2 className="text-card text-ink-primary">{milestone.title}</h2>
                  <div className="mt-3 stack-sm">
                    {milestone.paragraphs.map((paragraph, index) => (
                      <p key={`${milestone.period}-${index}`} className="text-body text-copy-primary">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <ClosingCta />
    </div>
  );
}
