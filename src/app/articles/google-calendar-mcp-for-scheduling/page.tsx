import {
  GuideArticle,
  GuideCode,
  GuideLink,
  GuideSources,
  buildGuideArticleMetadata,
  type GuideArticleConfig,
} from '../../components/GuideArticle';

const article = {
  headline: "Google Calendar MCP for scheduling: what it does and what it doesn't",
  seoTitle: 'Google Calendar MCP for scheduling meetings | Ask My Envoy',
  description:
    "A Google Calendar MCP lets an AI agent read and edit your events. It doesn't coordinate a meeting with other people. Here's the difference and the fix.",
  canonical: 'https://askmyenvoy.com/articles/google-calendar-mcp-for-scheduling',
  datePublished: '2026-12-06',
  dateModified: '2026-12-29',
  authorName: 'Eric Chevallet',
} satisfies GuideArticleConfig;

export const metadata = buildGuideArticleMetadata(article);

export default function GoogleCalendarMcpForSchedulingPage() {
  return (
    <GuideArticle config={article}>
      <p>
        Short answer: A Google Calendar MCP server is a connector that gives an AI agent tools to read and change one
        person&apos;s calendar, using that person&apos;s own Google permissions. It is built to manage your calendar. It
        is not built to arrange a meeting with someone else.
      </p>
      <p>
        This page explains what a Google Calendar MCP is, what the Claude MCP Google Calendar setup gives you, and
        where a coordination layer fits instead.
      </p>
      <p>Ask My Envoy is the trusted coordination layer between your agent and your network.</p>

      <h2 className="text-section text-section">
        What is a Google Calendar MCP?
      </h2>
      <p>
        The Model Context Protocol (MCP) is, in its maintainers&apos; words, &quot;an open-source standard for
        connecting AI applications to external systems.&quot; An AI application (the host, such as Claude or ChatGPT)
        connects to an MCP server, and the server exposes tools the model can call.
      </p>
      <p>Google publishes an official remote MCP server for Google Calendar. According to Google&apos;s documentation:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          The server URL is <GuideCode>https://calendarmcp.googleapis.com/mcp/v1</GuideCode>, over Streamable HTTP,
          with OAuth 2.0.
        </li>
        <li>
          It lets AI agents &quot;read data: list calendars, retrieve events, and check availability,&quot; &quot;take
          action: create, update, and delete events,&quot; and &quot;inherit the same permissions and data governance
          controls as the user.&quot;
        </li>
        <li>
          The tools are <GuideCode>create_event</GuideCode>, <GuideCode>delete_event</GuideCode>,{' '}
          <GuideCode>get_event</GuideCode>, <GuideCode>list_calendars</GuideCode>, <GuideCode>list_events</GuideCode>,{' '}
          <GuideCode>respond_to_event</GuideCode>, <GuideCode>search_events</GuideCode>,{' '}
          <GuideCode>suggest_time</GuideCode> and <GuideCode>update_event</GuideCode>.
        </li>
        <li>
          A fallback endpoint, <GuideCode>/mcp/v1self</GuideCode>, serves hosts that don&apos;t support form elicitation
          and omits tools that always require interactive approval under default policy.
        </li>
      </ul>
      <p>
        Google&apos;s setup involves a Google Cloud project, the Calendar API and Calendar MCP API enabled, and an
        OAuth client. The shape is the point: an MCP server for Google Calendar gives the model tools that work with
        the signed-in user&apos;s calendar access.
      </p>

      <h2 className="text-section">Using a Google Calendar MCP with Claude</h2>
      <p>
        Google&apos;s documentation names Claude as an MCP host for its Calendar server. Claude&apos;s connector
        directory also lists a Google Calendar connector with the same nine tool names, and describes it as able to
        &quot;check your availability, find free time slots, create and update events.&quot;
      </p>
      <p>
        Anthropic&apos;s pages are not fully consistent about what the connector can do. Claude&apos;s connector
        documentation page calls it read-only. The Help Center and the directory listing describe write actions. Test
        against your own account.
      </p>
      <p>
        Either way, the model works on your calendar, and on calendars your account can already see.{' '}
        <GuideCode>suggest_time</GuideCode> &quot;suggests available meeting time periods across one or more
        calendars,&quot; but the permissions are still the signed-in user&apos;s.
      </p>

      <h2 className="text-section">What a calendar MCP does not do</h2>
      <p>Scheduling with another person needs things a calendar MCP server does not provide:</p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line-default">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Need</th>
              <th className="py-3 pr-4 font-semibold text-ink-primary">Calendar MCP server</th>
              <th className="py-3 font-semibold text-ink-primary">What it would take</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line-default align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Read and change your events</th>
              <td className="py-3 pr-4">Yes, with your OAuth grant</td>
              <td className="py-3">—</td>
            </tr>
            <tr className="border-b border-line-default align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">See availability for people your account can see</th>
              <td className="py-3 pr-4">Within your permissions</td>
              <td className="py-3">—</td>
            </tr>
            <tr className="border-b border-line-default align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Know when someone outside your organization is free</th>
              <td className="py-3 pr-4">No</td>
              <td className="py-3">Something acting for them</td>
            </tr>
            <tr className="border-b border-line-default align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Apply their rules about who can book them</th>
              <td className="py-3 pr-4">No</td>
              <td className="py-3">Rules held on their side</td>
            </tr>
            <tr className="border-b border-line-default align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Apply your rules about who can book you</th>
              <td className="py-3 pr-4">No</td>
              <td className="py-3">Rules held on your side</td>
            </tr>
            <tr className="align-top">
              <th className="py-3 pr-4 font-semibold text-ink-primary">Coordinate a time with the other attendees</th>
              <td className="py-3 pr-4">No, it acts on calendars, not with people</td>
              <td className="py-3">
                Each person decides in their <GuideLink href="/trust-center">Trust Center</GuideLink> whom to
                approve
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Google&apos;s own documentation also points to the risk of giving a model write access to a calendar. It warns
        about indirect prompt injection, because AI applications &quot;have access to powerful tools and APIs through
        the Calendar MCP server&quot; and &quot;can read, modify, and delete data in your Google Account.&quot; Calendar
        events from unverified sources &quot;might contain hidden instructions.&quot; Google&apos;s advice is to use
        trusted tools only and review every action.
      </p>
      <p>
        None of this makes a calendar MCP a bad tool. It is the right tool when the job is &quot;manage my
        calendar.&quot; It is the wrong layer when the job is &quot;arrange a meeting with this person,&quot; and when
        you run several agents that would each need their own grant.
      </p>

      <h2 className="text-section">
        MCP server for Google Calendar vs. a coordination layer
      </h2>
      <p>The difference is who coordinates and who decides.</p>
      <p>
        <strong>Calendar MCP:</strong> your agent → MCP server → your calendar. Your agent holds a grant to your
        calendar and acts on it directly.
      </p>
      <p>
        <strong>Coordination layer:</strong> your agent → your Envoy → your calendar, which only you connected. Your
        agent asks; your Envoy coordinates with people in your network who have established the trust connection,
        within the permissions you set.
      </p>

      <h2 className="text-section">Where Ask My Envoy fits</h2>
      <p>
        Ask My Envoy publishes a <GuideLink href="/connect">connector</GuideLink> at{' '}
        <GuideCode>https://connect.askmyenvoy.com/mcp</GuideCode>. It is live. Ask My Envoy connects through an MCP
        connector. Whether you can add one depends on the agent you use. Your agent doesn&apos;t need everyone&apos;s
        calendar. It needs your Envoy. What the connector does, at the level we can state publicly:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Your agent talks to your own Envoy. It acts only on that Envoy, within the permissions you allowed.</li>
        <li>
          You connect the calendar; your Envoy coordinates. You connect your calendar yourself, on Google&apos;s or
          Microsoft&apos;s own page. Your agent gives you the link. When your agent needs a time with someone, it asks
          your Envoy.
        </li>
        <li>
          Booking needs your choice and your go-ahead. Your agent asks who the meeting is with, the duration, and the
          day or part of the day. Your Envoy offers free slots, you choose one, and you confirm the slot and the title
          before anything is booked. Your agent does not pick a slot or book on its own.
        </li>
        <li>
          The people you meet decide. Each person owns access in their{' '}
          <GuideLink href="/trust-center">Trust Center</GuideLink> and decides whom to approve. They don&apos;t
          need an Envoy of their own. Through the connector your agent can read your network but cannot change who can
          reach you.
        </li>
      </ul>
      <p>People can also use their Envoy directly in the Ask My Envoy app. Same Envoy, same rules.</p>

      <h2 className="text-section">Limits worth knowing before you build on it</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Your own calendar still has to be connected to Ask My Envoy. You connect it yourself, on Google&apos;s or
          Microsoft&apos;s own page.
        </li>
        <li>Your Envoy coordinates only with people who have established the trust connection.</li>
      </ul>
      <p>
        For setup steps, see <GuideLink href="/connect">Connect</GuideLink>. For a general explanation, read{' '}
        <GuideLink href="/articles/what-is-an-mcp-connector">
          what an MCP connector is and how to add one
        </GuideLink>
        .
      </p>
      <p>
        Related:{' '}
        <GuideLink href="/articles/can-chatgpt-schedule-meetings">
          Can ChatGPT schedule meetings with other people?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/ai-agents-calendar-access">
          Do you have to give every AI agent your calendar?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/chatgpt-google-calendar-safety">
          Is it safe to connect ChatGPT to Google Calendar?
        </GuideLink>
      </p>

      <GuideSources
        items={[
          { label: 'Model Context Protocol, What is MCP?', href: 'https://modelcontextprotocol.io/docs/getting-started/intro' },
          { label: 'Google for Developers, Configure the Google Calendar MCP server', href: 'https://developers.google.com/workspace/calendar/api/guides/configure-mcp-server' },
          { label: 'Google for Developers, All Google Workspace MCP server tools', href: 'https://developers.google.com/workspace/guides/mcp-server-tools' },
          { label: 'Claude connector directory, Google Calendar', href: 'https://claude.com/marketplace/connectors/google-calendar' },
          { label: 'Claude docs, Google Calendar connector', href: 'https://claude.com/docs/connectors/google/calendar' },
          { label: 'Claude Help Center, Use Google Workspace connectors', href: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors' },
        ]}
      />
    </GuideArticle>
  );
}
