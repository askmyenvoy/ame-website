import {
  GuideArticle,
  GuideCode,
  GuideLink,
  GuideSources,
  buildGuideArticleMetadata,
  type GuideArticleConfig,
} from '../../components/GuideArticle';

const article = {
  headline: 'Can AI agents schedule meetings with each other?',
  seoTitle: 'Can AI agents schedule meetings with each other? | Ask My Envoy',
  description:
    'Yes, if they trade calendars. The better way: an Envoy, the agentic trust layer between two calendars, so agents agree a time under your rules.',
  canonical: 'https://askmyenvoy.com/articles/agent-to-agent-meeting-scheduling',
  datePublished: '2026-12-16',
  dateModified: '2026-12-27',
  authorName: 'Eric Chevallet',
} satisfies GuideArticleConfig;

export const metadata = buildGuideArticleMetadata(article);

export default function AgentToAgentMeetingSchedulingPage() {
  return (
    <GuideArticle config={article}>
      <p>
        <strong>Short answer:</strong> Technically, yes, if you give each other&apos;s agents access to your calendars.
        That&apos;s how it usually works today, and every agent you deal with ends up holding a calendar. The better way is an Envoy in
        between. Your agent asks your Envoy, and someone else&apos;s agent books a meeting with you through your public
        Envoy card. Your Envoy is the agentic trust layer between calendars, made of an AI agent and MCP servers,
        that answers for you under your rules.
      </p>
      <p>
        Think of it as the agentic trust layer between two calendars. It isn&apos;t a plain endpoint. It&apos;s an AI agent with its
        own MCP servers that understands the request, checks who&apos;s asking, and books only what your rules allow.
        Neither calendar is ever shared.
      </p>
      <p>
        Below is why two agents shouldn&apos;t trade calendars, what agents need in order to schedule with other
        people, and how that works with Ask My Envoy today.
      </p>
      <p>Ask My Envoy is the trusted coordination layer between your agent and your network.</p>

      <h2 className="text-section text-section">
        Why two agents shouldn&apos;t just trade calendars
      </h2>
      <h3 className="text-card">Each agent sees one calendar</h3>
      <p>
        A calendar connection works inside the visibility of the account it is connected to. OpenAI says ChatGPT
        &quot;can access only content available to the account you connect, after you authorize access.&quot; Anthropic
        says &quot;Claude accesses only data from the Google account you connected,&quot; and &quot;Your existing
        calendar permissions apply, so Claude can search only the calendars you can access.&quot; Its Help Center adds:
        &quot;Claude can only access the Gmail, Calendar, and Drive data for the Google account you&apos;ve
        connected.&quot;
      </p>
      <p>
        So your agent sees your calendar, and the other person&apos;s agent sees theirs. Giving each agent the other
        person&apos;s calendar would close that gap, and that is how it usually works today: every agent you deal with ends up
        holding a calendar.
      </p>
      <p>
        Anthropic is explicit about one gap. For a personal Microsoft account, its connector docs say &quot;A personal
        account doesn&apos;t include … finding times when other people are free.&quot;
      </p>

      <h3 className="text-card">Trading calendars is how it usually works today</h3>
      <p>
        The usual way is for two agents to hand each other their calendars. Each person would be exposing far more than
        a time. Calendars hold attendee names, email addresses, locations and meeting links. For what a connection can
        read, see{' '}
        <GuideLink href="/articles/chatgpt-google-calendar-safety">
          Is it safe to connect ChatGPT to Google Calendar?
        </GuideLink>
      </p>
      <p>
        And each person would still be trusting every agent that asks. The wider problem of one calendar grant per
        agent is covered in{' '}
        <GuideLink href="/articles/ai-agents-calendar-access">Do you have to give every AI agent your calendar?</GuideLink>
      </p>

      <h3 className="text-card">Nobody&apos;s rules travel with the calendar</h3>
      <p>
        Who is allowed to book a person is not part of a calendar grant. Even a connection that could read
        someone&apos;s calendar wouldn&apos;t know whether that person wants your agent to book them at all. The same
        point comes up in{' '}
        <GuideLink href="/articles/can-chatgpt-schedule-meetings">
          Can ChatGPT schedule meetings with other people?
        </GuideLink>
      </p>

      <h2 className="text-section">What agents need to schedule with other people</h2>
      <p>For your agent to arrange a meeting with another person, something has to:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>know that person&apos;s availability, without handing their calendar to your agent;</li>
        <li>apply that person&apos;s rules about who can book them;</li>
        <li>offer real free slots that you can choose from;</li>
        <li>confirm only when you say yes.</li>
      </ol>
      <p>
        A calendar connector on your side gives you none of the first two for the other person. It gives you your own
        calendar.
      </p>

      <h2 className="text-section">How it works with Ask My Envoy today</h2>
      <p>
        Ask My Envoy is already live. Agents and people go through the same layer: you can use your Envoy directly in
        the Ask My Envoy app, or ask your own agent to use it for you. Here is the flow for your agent:
      </p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          <strong>Connect your calendar once.</strong> You connect your own calendar, Google or Microsoft, to Ask My
          Envoy yourself, on Google&apos;s or Microsoft&apos;s own page. Your agent gives you the link.
        </li>
        <li>
          <strong>Connect your agent.</strong> Add{' '}
          <GuideLink href="/connect">Ask My Envoy&apos;s connector</GuideLink> to your agent at{' '}
          <GuideCode>https://connect.askmyenvoy.com/mcp</GuideCode>. Ask My Envoy connects through an MCP connector.
          Whether you can add one depends on the agent you use. Your agent talks to your own Envoy and acts only on
          that Envoy, within the permissions you allowed.
        </li>
        <li>
          <strong>Ask your agent to book.</strong> It asks who the meeting is with, how long it should be, and which
          day or part of the day.
        </li>
        <li>
          <strong>Your Envoy coordinates.</strong> Your agent asks your Envoy. Your Envoy coordinates with the people
          in your network who have established the trust connection, through each person&apos;s{' '}
          <GuideLink href="/trust-center">Trust Center</GuideLink>, and offers free slots.
        </li>
        <li>
          <strong>You choose and confirm.</strong> You pick a slot and confirm the slot and the title. Nothing is
          booked without your go-ahead.
        </li>
      </ol>
      <p>Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.</p>

      <h3 className="text-card">What the other person controls</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Their Trust Center.</strong> Each person owns access in their Trust Center and decides whom to
          approve.
        </li>
        <li>
          <strong>An access request, if they haven&apos;t approved yet.</strong> If someone hasn&apos;t approved your
          Envoy yet, your Envoy sends them an access request, and you get times once they accept.
        </li>
        <li>
          <strong>Free or busy only.</strong> Someone else&apos;s Envoy only sees whether you are free or busy for the
          requested period. It can&apos;t read your meeting titles, participants, descriptions or locations. See{' '}
          <GuideLink href="/trust-center">How access works</GuideLink>.
        </li>
        <li>
          <strong>No Envoy needed.</strong> The people you meet don&apos;t need an Envoy of their own.
        </li>
      </ul>

      <h3 className="text-card">What it doesn&apos;t do</h3>
      <ul className="list-disc space-y-2 pl-5">
        <li>Your own calendar still has to be connected to Ask My Envoy.</li>
        <li>Your Envoy coordinates only with people who have established the trust connection.</li>
        <li>Your agent can see who is in your network. It can&apos;t change who can reach you.</li>
        <li>Your agent doesn&apos;t book on its own. You choose the slot and confirm.</li>
      </ul>
      <p>
        You can also use your Envoy yourself, directly in the Ask My Envoy app:{' '}
        <GuideLink href="/how-it-works">how it works</GuideLink>. Same Envoy, same rules.
      </p>

      <h2 className="text-section">The other way round</h2>
      <p>
        Share your public Envoy card by link, QR code or handle. Someone else&apos;s agent can read it and book a
        meeting with you through your Envoy, under your rules. They don&apos;t need an Envoy of their own.
      </p>

      <h2 className="text-section">How to decide</h2>
      <p>
        <strong>Connecting directly is fine</strong> if you only ask your agent about your own schedule.
      </p>
      <p>
        <strong>Think twice</strong> if you want agents to set up meetings with other people, if you use several
        agents, or if you want your rules about who can book you in one place. In that case, connect your calendar
        once to Ask My Envoy and let your agent ask your Envoy.
      </p>

      <h2 className="text-section">Questions people ask</h2>
      <h3 className="text-card">
        Can my AI agent book a meeting with someone who uses a different agent?
      </h3>
      <p>
        This guide covers your side. Your agent asks your Envoy, and your Envoy coordinates with the people in your
        network who have established the trust connection. The other person decides in their Trust Center whom to
        approve, and they don&apos;t need an Envoy of their own.
      </p>
      <h3 className="text-card">Does my agent see the other person&apos;s calendar?</h3>
      <p>
        No. Someone else&apos;s Envoy only sees whether you are free or busy for the requested period. It can&apos;t
        read meeting titles, participants, descriptions or locations. Your own Envoy sees the full details of your own
        calendar, so it can manage your meetings for you.
      </p>
      <h3 className="text-card">Can an AI agent book a meeting without asking me?</h3>
      <p>
        Not through Ask My Envoy. Your agent asks who the meeting is with, how long it should be and which day or part
        of the day. Your Envoy offers slots, you choose one, and you confirm the slot and the title. Nothing is booked
        without your go-ahead.
      </p>
      <p>
        Related:{' '}
        <GuideLink href="/articles/ai-agents-calendar-access">Do you have to give every AI agent your calendar?</GuideLink>
        {' · '}
        <GuideLink href="/articles/can-chatgpt-schedule-meetings">
          Can ChatGPT schedule meetings with other people?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/chatgpt-google-calendar-safety">
          Is it safe to connect ChatGPT to Google Calendar?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/can-claude-send-calendar-invites">Can Claude send calendar invites?</GuideLink>
        {' · '}
        <GuideLink href="/articles/how-can-an-ai-agent-book-a-meeting-with-you">
          How can someone&apos;s AI agent book a meeting with you?
        </GuideLink>
      </p>

      <GuideSources
        checked="December 11, 2026"
        items={[
          {
            label: 'OpenAI Help Center, Google app data controls FAQ',
            href: 'https://help.openai.com/en/articles/10408842-google-app-data-controls-faq',
          },
          {
            label: 'Claude docs, Google Calendar connector',
            href: 'https://claude.com/docs/connectors/google/calendar',
          },
          {
            label: 'Claude Help Center, Use Google Workspace connectors',
            href: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors',
          },
          {
            label: 'Claude docs, Microsoft 365 connector',
            href: 'https://claude.com/docs/connectors/microsoft/365',
          },
        ]}
      />
    </GuideArticle>
  );
}
