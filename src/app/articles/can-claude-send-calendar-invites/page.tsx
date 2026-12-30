import {
  GuideArticle,
  GuideCode,
  GuideLink,
  GuideSources,
  buildGuideArticleMetadata,
  type GuideArticleConfig,
} from '../../components/GuideArticle';

const article = {
  headline: 'Can Claude send calendar invites?',
  seoTitle: 'Can Claude send calendar invites? | Ask My Envoy',
  description:
    'Claude can put meetings on your own calendar in some setups. Agreeing a time with someone else takes more. What works today, and what your agent needs.',
  canonical: 'https://askmyenvoy.com/articles/can-claude-send-calendar-invites',
  datePublished: '2026-12-16',
  dateModified: '2026-12-29',
  authorName: 'Eric Chevallet',
} satisfies GuideArticleConfig;

export const metadata = buildGuideArticleMetadata(article);

export default function CanClaudeSendCalendarInvitesPage() {
  return (
    <GuideArticle config={article}>
      <p>
        <strong>Short answer:</strong> Yes for your own calendar, depending on the calendar and the account. Anthropic
        says Claude can create events and send invitations to attendees in Outlook, while for Google Calendar
        Anthropic&apos;s own pages disagree. Finding a time that works for someone outside your organization takes
        something on their side, and a booking link or poll only moves the choice to them.
      </p>
      <p>
        Below is what Anthropic&apos;s official documentation says today for Google Calendar and for Outlook, followed
        by what it takes for an AI agent to schedule with another person.
      </p>
      <p>Ask My Envoy is the trusted coordination layer between your agent and your network.</p>

      <h2 className="text-section text-section">
        Can Claude send calendar invites in Google Calendar?
      </h2>
      <p>
        It depends on which Anthropic page you read, and they do not fully agree. Claude&apos;s connector documentation
        page for Google Calendar says the connector is read-only and that Claude &quot;can&apos;t create, modify, or
        delete calendar events&quot; or &quot;send calendar invitations.&quot; Anthropic&apos;s Help Center article on
        Google Workspace connectors says Claude can &quot;create, update, and delete events with full
        customization&quot; and &quot;manage attendee lists.&quot; We haven&apos;t tested this on a real Google
        account, so treat it as unverified.
      </p>
      <p>
        So even when Claude can put a meeting on your calendar, that still uses your own calendar, not the other
        person&apos;s. For the wider picture, see{' '}
        <GuideLink href="/articles/can-chatgpt-schedule-meetings">
          Can ChatGPT schedule meetings with other people?
        </GuideLink>
      </p>

      <h2 className="text-section">Can Claude send calendar invites in Outlook?</h2>
      <p>
        Anthropic&apos;s Microsoft 365 connector can &quot;create, update, and delete calendar events and find meeting
        times&quot; in Outlook with a work or school account, once administrators turn on write actions. Anthropic&apos;s
        Help Center adds that, with write tools enabled, Claude can &quot;send invitations to attendees.&quot;
      </p>
      <p>
        With a personal Microsoft account, Claude can manage calendar events, but Anthropic notes a personal account
        does not include &quot;finding times when other people are free.&quot;
      </p>

      <h2 className="text-section">Where it stops: the other person</h2>
      <p>Scheduling with someone else has two parts: knowing when they are free, and getting their agreement to a time.</p>
      <p>
        <strong>Inside your organization</strong>, the first part can work. Claude&apos;s Microsoft 365 connector can
        find meeting times for work accounts, and Anthropic&apos;s Help Center says Claude can &quot;find mutual
        availability across attendees&quot; in Google Calendar. Both are limited to what your account can already see:
        &quot;Claude accesses only data from the Google account you connected.&quot;
      </p>
      <p>
        <strong>Outside your organization</strong>, neither part works from your account alone. Your agent cannot see
        the other person&apos;s calendar. It can send an invitation for a time you picked, but that is a proposal, not
        an agreed time.
      </p>
      <p>
        The usual workarounds don&apos;t close that gap. A{' '}
        <GuideLink href="/articles/booking-links-and-meeting-coordination">booking link</GuideLink> moves the choice to the
        other person, and a poll collects everyone&apos;s answers. Neither means your agent scheduled the meeting with
        them. Calendar access on its own is covered in{' '}
        <GuideLink href="/articles/google-calendar-mcp-for-scheduling">
          Google Calendar MCP for scheduling: what it does and what it doesn&apos;t
        </GuideLink>.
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
        own page. Your agent gives you the link. Then you connect your agent to{' '}
        <GuideLink href="/connect">Ask My Envoy&apos;s connector</GuideLink> at{' '}
        <GuideCode>https://connect.askmyenvoy.com/mcp</GuideCode>. Your agent talks to your own Envoy and acts only on
        that Envoy, within the permissions you allowed. Ask My Envoy connects through an MCP connector. Whether you can
        add one depends on the agent you use. Your agent doesn&apos;t need everyone&apos;s calendar. It needs your
        Envoy. Your Envoy coordinates with the people in your network who have established the trust connection. To
        learn what adding a connector means, read{' '}
        <GuideLink href="/articles/what-is-an-mcp-connector">What is an MCP connector?</GuideLink>, or follow the{' '}
        <GuideLink href="/articles/what-is-an-mcp-connector#claude">steps for adding Ask My Envoy to Claude</GuideLink>.
      </p>
      <p>When you ask it to schedule something, the flow is:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Your agent asks who the meeting is with, how long it should be, and which day or part of the day.</li>
        <li>Your Envoy offers free slots.</li>
        <li>You choose one.</li>
        <li>You confirm the slot and the title, and the meeting is booked only after your go-ahead.</li>
      </ol>
      <p>Your agent does not pick the slot for you or book on its own.</p>
      <p>
        <strong>The honest limits:</strong>
      </p>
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
        <GuideLink href="/articles/google-calendar-mcp-for-scheduling">
          Google Calendar MCP for scheduling: what it does and what it doesn&apos;t
        </GuideLink>
      </p>

      <GuideSources
        checked="December 11, 2026"
        items={[
          {
            label: 'Claude docs, Google Calendar connector',
            href: 'https://claude.com/docs/connectors/google/calendar',
          },
          {
            label: 'Claude Help Center, Use Google Workspace connectors',
            href: 'https://support.claude.com/en/articles/10166901-use-google-workspace-connectors',
          },
          {
            label: 'Claude connector directory, Google Calendar',
            href: 'https://claude.com/marketplace/connectors/google-calendar',
          },
          {
            label: 'Claude Help Center, Connect to Microsoft 365',
            href: 'https://support.claude.com/en/articles/15183774-connect-to-microsoft-365',
          },
          {
            label: 'Claude Help Center, Set up the Microsoft 365 connector',
            href: 'https://support.claude.com/en/articles/12542951-set-up-the-microsoft-365-connector',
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
