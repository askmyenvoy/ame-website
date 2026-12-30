import {
  GuideArticle,
  GuideCode,
  GuideLink,
  GuideSources,
  buildGuideArticleMetadata,
  type GuideArticleConfig,
} from '../../components/GuideArticle';

const article = {
  headline: 'Do you have to give every AI agent your calendar?',
  seoTitle: 'AI agents and calendar access: give it once | Ask My Envoy',
  description:
    "You don't have to give every AI agent your calendar. Connect it once to a trusted layer, and let your agents ask your Envoy. Here's how it works.",
  canonical: 'https://askmyenvoy.com/articles/ai-agents-calendar-access',
  datePublished: '2026-12-06',
  dateModified: '2026-12-29',
  authorName: 'Eric Chevallet',
} satisfies GuideArticleConfig;

export const metadata = buildGuideArticleMetadata(article);

export default function AiAgentsCalendarAccessPage() {
  return (
    <GuideArticle config={article}>
      <p>
        Short answer: No. Each calendar connection is a separate grant to a separate system. You can connect
        your calendar once to a trusted coordination layer, let your agents ask that layer, and let each person you
        meet decide whom to approve.
      </p>
      <p>Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.</p>
      <p>
        Ask My Envoy is the trusted coordination layer between your agent and your network: your agent asks
        your Envoy, and your Envoy coordinates with each person through their{' '}
        <GuideLink href="/trust-center">Trust Center</GuideLink>.
      </p>
      <p>
        Related:{' '}
        <GuideLink href="/articles/chatgpt-google-calendar-safety">
          Is it safe to connect ChatGPT to Google Calendar?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/can-chatgpt-schedule-meetings">
          Can ChatGPT schedule meetings with other people?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/google-calendar-mcp-for-scheduling">
          Google Calendar MCP for scheduling: what it does and what it doesn&apos;t
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/how-can-an-ai-agent-book-a-meeting-with-you">
          How can someone&apos;s AI agent book a meeting with you?
        </GuideLink>
      </p>

      <h2 className="text-section text-section">
        Why every agent wants your calendar
      </h2>
      <p>
        Calendar access is one of the first things agents are built to use. The MCP documentation gives
        &quot;agents can access your Google Calendar&quot; as one of its first examples of what the protocol enables.
        OpenAI offers Google Calendar, Outlook Calendar and, since October 2026, iCloud Calendar plugins for
        ChatGPT. Anthropic offers Google Calendar and Microsoft 365 connectors for Claude. Google publishes an
        official Calendar MCP server for AI applications such as Claude.
      </p>
      <p>Each of these is a reasonable product on its own. The problem shows up when you use more than one.</p>

      <h2 className="text-section">
        Can I share my calendar with ChatGPT? Can I connect my calendar to Claude?
      </h2>
      <p>
        Yes to both, and each product&apos;s own docs cover how. Before you do, read what the connection grants:{' '}
        <GuideLink href="/articles/chatgpt-google-calendar-safety">
          Is it safe to connect ChatGPT to Google Calendar?
        </GuideLink>
      </p>

      <h2 className="text-section">The problem with one calendar grant per agent</h2>
      <p>When you share your calendar with each agent separately:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>You track several sets of permissions. Each agent has its own settings for reading, writing and approvals.</li>
        <li>Each one can see more than times. Calendars hold attendee names, email addresses, locations, meeting links and notes.</li>
        <li>
          Each one is exposed to what&apos;s in your calendar. Google&apos;s documentation for its Calendar MCP server
          warns that events from unverified sources &quot;might contain hidden instructions,&quot; and advises reviewing
          every action an AI application takes for you.
        </li>
        <li>
          None of them solves the other side. Connecting your calendar lets an agent work on your schedule. To book
          with someone else, it also needs to know when they are free, and they won&apos;t connect their calendar to
          every agent that asks. That is the bottleneck.
        </li>
      </ul>
      <p>
        So the more agents you use, the more grants you manage, and the actual job, getting a time agreed with
        another person, is still not done.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line-default">
              <th className="py-3 pr-4" />
              <th className="py-3 pr-4 font-semibold text-ink-primary">One grant per agent</th>
              <th className="py-3 font-semibold text-ink-primary">One layer</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line-default align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Where permissions live</th>
              <td className="py-3 pr-4">In each agent&apos;s own settings</td>
              <td className="py-3">With your Envoy, within the permissions you set</td>
            </tr>
            <tr className="border-b border-line-default align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Who decides who can book you</th>
              <td className="py-3 pr-4">Not covered by a calendar grant</td>
              <td className="py-3">You, per person</td>
            </tr>
            <tr className="align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">What the other person has to do</th>
              <td className="py-3 pr-4">Share their availability some other way, such as a booking link or a poll</td>
              <td className="py-3">
                Decide in their <GuideLink href="/trust-center">Trust Center</GuideLink> whom to approve. They
                don&apos;t need an Envoy of their own.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-section">One trusted layer, decided per relationship</h2>
      <p>The alternative is to separate two things that calendar connectors combine:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Calendar access. Given once, by you, to one coordination layer.</li>
        <li>Scheduling requests. Made by the agent you choose to connect, to that layer, within the permissions you set.</li>
      </ol>
      <p>
        In that model your agent asks your Envoy, and your Envoy does the coordinating. The layer answers with
        free slots, you choose, and nothing is booked without your go-ahead. Who can book you is a decision you
        make per person, not something every new agent gets by default.
      </p>

      <h2 className="text-section">What that looks like with Ask My Envoy</h2>
      <p>
        Ask My Envoy is that layer, and it is already live. Agents and people go through the same layer: you can use
        your Envoy directly in the Ask My Envoy app, or ask your own agent to use it for you.
      </p>
      <p>How it works today:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>You connect your calendar once. You choose Google or Microsoft and connect it yourself, on Google&apos;s or Microsoft&apos;s own page. Your agent gives you the link.</li>
        <li>
          Your agent connects to your Envoy. The <GuideLink href="/connect">connector</GuideLink> is at{' '}
          <GuideCode>https://connect.askmyenvoy.com/mcp</GuideCode>. A connected agent talks to your own Envoy and
          acts only on that Envoy, within the permissions you allowed. Ask My Envoy connects through an MCP
          connector. Whether you can add one depends on the agent you use. Your Envoy coordinates with people in
          your network who have established the trust connection. Read{' '}
          <GuideLink href="/articles/what-is-an-mcp-connector">
            what it means to add a connector to an AI agent
          </GuideLink>
          .
        </li>
        <li>
          Booking stays your decision. Your agent asks who the meeting is with, how long, and which day or part of
          the day. Your Envoy offers free slots, you choose one, and you confirm the slot and the title. Nothing is
          booked without your go-ahead.
        </li>
        <li>
          The people you meet decide. Each person owns access in their{' '}
          <GuideLink href="/trust-center">Trust Center</GuideLink> and decides whom to approve. They don&apos;t
          need an Envoy of their own. Through the connector, an agent can read your network but can&apos;t change who
          can reach you.
        </li>
      </ul>

      <h2 className="text-section">What it doesn&apos;t do</h2>
      <p>To be clear about the limits:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Your calendar still has to be connected to Ask My Envoy. You are choosing one place to connect it, not avoiding the connection altogether.</li>
        <li>Your Envoy coordinates only with people who have established the trust connection.</li>
        <li>Your agent does not book on its own. You choose the slot and confirm.</li>
      </ul>

      <h2 className="text-section">The decision in one line</h2>
      <p>
        If you want an agent to answer questions about your own schedule, connecting it directly is fine. If you
        want your agents to set up meetings with other people, remember that those people won&apos;t connect their
        calendar to every agent that asks. Connect your calendar once to Ask My Envoy, the trusted coordination
        layer between your agent and your network, and let your agents ask your Envoy.
      </p>

      <GuideSources
        items={[
          { label: 'Model Context Protocol, What is MCP?', href: 'https://modelcontextprotocol.io/docs/getting-started/intro' },
          { label: 'OpenAI, Google Calendar plugin for ChatGPT', href: 'https://openai.com/business/plugins/google-calendar/' },
          { label: 'OpenAI Help Center, Outlook Email and Calendar apps in ChatGPT', href: 'https://help.openai.com/en/articles/12512241-outlook-email-and-calendar-apps-in-chatgpt' },
          { label: 'OpenAI Help Center, ChatGPT release notes (October 27, 2026)', href: 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes' },
          { label: 'Claude Help Center, Use Google Workspace connectors', href: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors' },
          { label: 'Claude docs, Microsoft 365 connector', href: 'https://claude.com/docs/connectors/microsoft/365' },
          { label: 'Google for Developers, Configure the Google Calendar MCP server', href: 'https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server' },
        ]}
      />
    </GuideArticle>
  );
}
