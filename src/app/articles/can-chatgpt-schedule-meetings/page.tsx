import {
  GuideArticle,
  GuideCode,
  GuideLink,
  GuideSources,
  buildGuideArticleMetadata,
  type GuideArticleConfig,
} from '../../components/GuideArticle';

const article = {
  headline: 'Can ChatGPT schedule meetings with other people?',
  seoTitle: 'Can ChatGPT schedule meetings with others? | Ask My Envoy',
  description:
    'ChatGPT can add meetings to your own calendar. Agreeing a time with someone else takes more. What works today, and what your agent needs.',
  canonical: 'https://askmyenvoy.com/articles/can-chatgpt-schedule-meetings',
  datePublished: '2026-12-06',
  dateModified: '2026-12-29',
  authorName: 'Eric Chevallet',
} satisfies GuideArticleConfig;

export const metadata = buildGuideArticleMetadata(article);

export default function CanChatgptScheduleMeetingsPage() {
  return (
    <GuideArticle config={article}>
      <p>
        Short answer: Yes for your own calendar. With a connected calendar and write actions turned on, ChatGPT and
        Claude can create an event and invite people. Finding a time that works for someone outside your
        organization takes something on their side, and a booking link or poll only moves the choice to them.
      </p>
      <p>
        Below is what the official documentation says today for ChatGPT, for Claude, and for Outlook, followed by
        what it takes for an AI agent to schedule with another person.
      </p>
      <p>Ask My Envoy is the trusted coordination layer between your agent and your network.</p>

      <h2 className="text-section text-section">
        Can ChatGPT schedule meetings?
      </h2>
      <p>
        OpenAI&apos;s Google Calendar plugin page describes it as a way to &quot;view upcoming events and attendee
        availability to plan meetings,&quot; and lists its capabilities as &quot;Interactive, Write.&quot;
      </p>
      <p>
        The write side is newer and depends on your setup. OpenAI&apos;s ChatGPT Business release notes for March 13,
        2026 say Google and Microsoft apps gained write actions, including the ability to &quot;set up meetings using
        the respective calendar apps,&quot; and that these write actions &quot;remain disabled by default until
        workspace admins enable them.&quot; If ChatGPT only reads your calendar, that setting is a likely reason.
      </p>
      <p>
        So yes: with a connected calendar and write actions available, ChatGPT can put a meeting on your calendar.
        That still uses your own calendar, not the other person&apos;s.
      </p>

      <h2 className="text-section">Can Claude schedule meetings for me?</h2>
      <p>It depends on which Anthropic page you read, and they do not fully agree.</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Anthropic&apos;s Help Center article on Google Workspace connectors says Claude can &quot;create, update, and
          delete events with full customization,&quot; &quot;find mutual availability across attendees,&quot; and set up
          recurring meetings.
        </li>
        <li>
          The Google Calendar listing in Claude&apos;s connector directory lists tools including <GuideCode>create_event</GuideCode>,{' '}
          <GuideCode>update_event</GuideCode> and <GuideCode>suggest_time</GuideCode>.
        </li>
        <li>
          Claude&apos;s connector documentation page for Google Calendar says the connector is read-only and that Claude
          &quot;can&apos;t create, modify, or delete calendar events&quot; or &quot;send calendar invitations.&quot;
        </li>
      </ul>
      <p>
        If you need Claude to create events, check what your own account shows. When it can act, the Help Center says
        each action needs your explicit approval by default, outside Auto mode.
      </p>

      <h2 className="text-section">
        Can ChatGPT or Claude schedule meetings in Outlook?
      </h2>
      <p>
        <strong>ChatGPT.</strong> OpenAI&apos;s Outlook Calendar app reads events and &quot;basic availability and
        scheduling information,&quot; and can create, update, RSVP to, cancel or delete events on supported shared
        calendars when the required permissions and actions are enabled. A Microsoft Entra administrator may need to
        approve some permissions.
      </p>
      <p>
        <strong>Claude.</strong> Anthropic&apos;s Microsoft 365 connector can &quot;create, update, and delete calendar
        events and find meeting times&quot; in Outlook with a work or school account, once administrators turn on write
        actions. With a personal Microsoft account, Claude can manage calendar events, but Anthropic notes a personal
        account does not include &quot;finding times when other people are free.&quot;
      </p>

      <h2 className="text-section">Where it stops: the other person</h2>
      <p>
        Scheduling with someone else has two parts: knowing when they are free, and getting their agreement to a time.
      </p>
      <p>
        Inside your organization, the first part can work. OpenAI&apos;s Google Calendar plugin mentions attendee
        availability, and Claude&apos;s Microsoft 365 connector can find meeting times for work accounts. Both are
        limited to what your account can already see. OpenAI notes that ChatGPT can access only content available to
        the account you connect.
      </p>
      <p>
        Outside your organization, neither part works from your account alone. Your agent cannot see the other
        person&apos;s calendar. It can send an invitation for a time you picked, but that is a proposal, not an agreed
        time. The usual workarounds don&apos;t close that gap. A{' '}
        <GuideLink href="/articles/booking-links-and-meeting-coordination">booking link</GuideLink> moves the choice to the
        other person, and a poll collects everyone&apos;s answers. Neither means your agent scheduled the meeting with
        them.
      </p>

      <h2 className="text-section">What scheduling with someone else actually needs</h2>
      <p>For your agent to arrange a meeting with another person, something on the other side has to:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>know that person&apos;s availability, without handing their calendar to your agent;</li>
        <li>apply that person&apos;s rules about who can book them;</li>
        <li>offer real free slots that you can choose from;</li>
        <li>confirm only when you say yes.</li>
      </ol>
      <p>
        A calendar connector on your side gives you none of these for the other person. It gives you your own calendar.
      </p>

      <h2 className="text-section">How Ask My Envoy handles it</h2>
      <p>
        Ask My Envoy is the trusted coordination layer between your agent and your network, and it is already live. You
        connect your own calendar, Google or Microsoft, to Ask My Envoy yourself, on Google&apos;s or Microsoft&apos;s
        own page. Your agent gives you the link. Then you connect your agent to Ask My Envoy&apos;s{' '}
        <GuideLink href="/connect">connector</GuideLink> at <GuideCode>https://connect.askmyenvoy.com/mcp</GuideCode>.
        Your agent talks to your own Envoy and acts only on that Envoy, within the permissions you allowed. Ask My
        Envoy connects through an MCP connector. Whether you can add one depends on the agent you use. Your agent
        doesn&apos;t need everyone&apos;s calendar. It needs your Envoy. Your Envoy coordinates with the people in your
        network who have established the trust connection. See{' '}
        <GuideLink href="/articles/what-is-an-mcp-connector">what an MCP connector is</GuideLink> and follow the{' '}
        <GuideLink href="/articles/what-is-an-mcp-connector#chatgpt">steps for adding Ask My Envoy to ChatGPT</GuideLink>.
      </p>
      <p>When you ask it to schedule something, the flow is:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Your agent asks who the meeting is with, how long it should be, and which day or part of the day.</li>
        <li>Your Envoy offers free slots.</li>
        <li>You choose one.</li>
        <li>You confirm the slot and the title, and the meeting is booked only after your go-ahead.</li>
      </ol>
      <p>Your agent does not pick the slot for you or book on its own.</p>
      <p>The honest limits:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Your own calendar still has to be connected to Ask My Envoy.</li>
        <li>
          The other person decides. Each person owns access in their{' '}
          <GuideLink href="/trust-center">Trust Center</GuideLink> and decides whom to approve. They don&apos;t
          need an Envoy of their own.
        </li>
        <li>Your agent can see who is in your network. It cannot change who can reach you.</li>
      </ul>
      <p>You can also use your Envoy yourself, directly in the Ask My Envoy app.</p>
      <p>
        Related:{' '}
        <GuideLink href="/articles/ai-agents-calendar-access">
          Do you have to give every AI agent your calendar?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/chatgpt-google-calendar-safety">
          Is it safe to connect ChatGPT to Google Calendar?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/google-calendar-mcp-for-scheduling">
          Google Calendar MCP for scheduling: what it does and what it doesn&apos;t
        </GuideLink>
      </p>

      <GuideSources
        items={[
          { label: 'OpenAI, Google Calendar plugin for ChatGPT', href: 'https://openai.com/business/plugins/google-calendar/' },
          { label: 'OpenAI Help Center, ChatGPT Business release notes (March 13, 2026)', href: 'https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes' },
          { label: 'OpenAI Help Center, Outlook Email and Calendar apps in ChatGPT', href: 'https://help.openai.com/en/articles/12512241-outlook-email-and-calendar-apps-in-chatgpt' },
          { label: 'OpenAI Help Center, Google app data controls FAQ', href: 'https://help.openai.com/en/articles/10408842-google-app-data-controls-faq' },
          { label: 'Claude Help Center, Use Google Workspace connectors', href: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors' },
          { label: 'Claude connector directory, Google Calendar', href: 'https://claude.com/marketplace/connectors/google-calendar' },
          { label: 'Claude docs, Google Calendar connector', href: 'https://claude.com/docs/connectors/google/calendar' },
          { label: 'Claude docs, Microsoft 365 connector', href: 'https://claude.com/docs/connectors/microsoft/365' },
        ]}
      />
    </GuideArticle>
  );
}
