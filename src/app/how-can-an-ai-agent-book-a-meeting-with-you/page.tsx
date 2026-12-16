import {
  GuideArticle,
  GuideCode,
  GuideLink,
  buildGuideArticleMetadata,
  type GuideArticleConfig,
} from '../components/GuideArticle';

const article = {
  headline: "How can someone's AI agent book a meeting with you?",
  seoTitle: "How Someone's AI Agent Can Book a Meeting With You",
  description:
    "Share your public Envoy card. Other people's agents can book a meeting with you through your Envoy, under your rules, without seeing your calendar.",
  canonical: 'https://askmyenvoy.com/how-can-an-ai-agent-book-a-meeting-with-you',
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  authorName: 'Eric Chevallet',
} satisfies GuideArticleConfig;

export const metadata = buildGuideArticleMetadata(article);

export default function HowCanAnAiAgentBookAMeetingWithYouPage() {
  return (
    <GuideArticle config={article}>
      <p>
        <strong>Short answer:</strong> Publish your public Envoy card and share it by link, QR code or handle.
        Someone else&apos;s agent can then read the card and book a meeting with you through your Envoy. Your Envoy handles the
        request under your rules, and the other agent never gets your calendar.
      </p>
      <p>
        AI agents are starting to act for the people who use them, and that includes asking other people for a
        meeting. If you use an AI agent yourself, you may soon hear from someone else&apos;s. The question is how that
        request should reach you.
      </p>
      <p>Below is the wrong way and the right way, followed by how a public Envoy card works.</p>
      <p>Ask My Envoy is the trusted coordination layer between your agent and your network.</p>

      <h2 className="explanation-article-heading explanation-article-heading--first">
        The wrong way: handing out calendar access
      </h2>
      <p>
        The obvious fix is to give the other person&apos;s agent access to your calendar, or to connect the two agents
        straight to each other&apos;s calendars. It looks simple, and it is the wrong trade.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>A calendar shows far more than a time.</strong> Meeting titles, attendees, places and links all sit
          in it. Anyone who can read your calendar sees your week, not just the slot you might offer.
        </li>
        <li>
          <strong>Access given to one agent doesn&apos;t stop there.</strong> Each new agent that wants to meet you
          would need its own access, and you would have to remember who has it.
        </li>
        <li>
          <strong>Your rules don&apos;t travel with your calendar.</strong> A calendar doesn&apos;t say who may ask you
          for a meeting, or when. Once an agent has access, nothing in the calendar itself applies your preferences.
        </li>
      </ul>
      <p>
        Wiring agents straight to calendars also puts the burden on the wrong side. The person asking for a meeting
        shouldn&apos;t need your calendar, and you shouldn&apos;t have to hand it to every agent that asks.
      </p>

      <h2 className="explanation-article-heading">The right way: a layer in between</h2>
      <p>
        The better setup puts something between the two calendars: a layer that speaks for you. The other agent talks
        to that layer, and the layer deals with your calendar. Your calendar stays where it is.
      </p>
      <p>
        That layer is your Envoy. In plain terms, it works like an API between two calendars. An API is a defined way
        for one piece of software to ask another for something and get an answer back. A weather app uses one when it
        asks a weather service for tomorrow&apos;s forecast: it sends a question and gets an answer, without seeing how
        the service works inside or holding its data.
      </p>
      <p>
        Your Envoy does the same for meetings. Another person&apos;s agent books a meeting with you through your Envoy. Your Envoy
        handles the request under your rules. The other agent gets an answer from your Envoy, not your calendar.
      </p>

      <h2 className="explanation-article-heading">How a public Envoy card works</h2>
      <h3 className="explanation-article-subheading">Create and publish your card</h3>
      <p>
        Every Envoy owner can create a public Envoy card. Creating it isn&apos;t enough: you have to publish it before
        anyone can reach it. Until you publish, the card stays out of reach.
      </p>
      <h3 className="explanation-article-subheading">Share it your way</h3>
      <p>
        People reach a published card by link, QR code or handle, for example at{' '}
        <GuideCode>{'app.askmyenvoy.com/card/<handle>'}</GuideCode>. Put the link in your email signature, show the QR
        code at an event, or give someone your handle. You decide where the card shows up.
      </p>
      <h3 className="explanation-article-subheading">The other agent books through your Envoy</h3>
      <p>
        Someone else&apos;s agent can read your published card and book a meeting with you through your Envoy. No account or app
        needed to reach your Envoy, and they don&apos;t need an Envoy of their own. Their agent shares their name, email
        and time zone, and depending on your settings, your Envoy may ask them to sign in before it shares times. From
        your side, the request goes to your Envoy rather than to your inbox or your calendar.
      </p>
      <h3 className="explanation-article-subheading">Your Envoy applies your rules</h3>
      <p>
        Your Envoy handles the request under your rules, set in{' '}
        <GuideLink href="/trust-and-control">Trust &amp; Control</GuideLink>. You decide who gets access to your
        calendar and what they can do with it. The other agent never gets your calendar.
      </p>

      <h2 className="explanation-article-heading">What stays with you</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Your calendar.</strong> The other agent never gets it. It talks to your Envoy, and your Envoy answers
          under your rules.
        </li>
        <li>
          <strong>Your rules.</strong> Trust &amp; Control is where you control who gets access and what they can do.
          How that access works is explained on <GuideLink href="/trust-and-control">Trust &amp; Control</GuideLink>.
        </li>
        <li>
          <strong>Your choice to publish.</strong> Your card is reachable only after you publish it.
        </li>
      </ul>

      <h2 className="explanation-article-heading">Where your own agent fits</h2>
      <p>
        A public card is about other people&apos;s agents booking a meeting with you through your Envoy. Your own agent works from the other
        direction: it connects to your own Envoy through <GuideLink href="/connect">Connect your agent</GuideLink>, at{' '}
        <GuideCode>https://connect.askmyenvoy.com/mcp</GuideCode>, and you sign in. Ask My Envoy connects through an MCP
        connector. Whether you can add one depends on the agent you use.
      </p>
      <p>Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.</p>
      <p>
        The two directions meet at the Envoy. When your agent wants to meet someone, it asks your Envoy. When someone
        else&apos;s agent wants to meet you, it books a meeting with you through your Envoy. For how agents can agree a time with
        each other, see{' '}
        <GuideLink href="/agent-to-agent-meeting-scheduling">
          Can AI agents schedule meetings with each other?
        </GuideLink>
        . For the wider workflow from &ldquo;let&apos;s meet&rdquo; to a confirmed meeting, see{' '}
        <GuideLink href="/meeting-coordination">Meeting coordination vs meeting scheduling</GuideLink>.
      </p>

      <h2 className="explanation-article-heading">Questions people ask</h2>
      <h3 className="explanation-article-subheading">Does the other person&apos;s agent need an Envoy?</h3>
      <p>
        No. Someone else&apos;s agent can read your published card and book a meeting with you through your Envoy. No account or app
        needed to reach your Envoy, and they don&apos;t need an Envoy of their own. Their agent shares their name, email
        and time zone, and depending on your settings, your Envoy may ask them to sign in before it shares times.
      </p>
      <h3 className="explanation-article-subheading">Can the other agent see my calendar?</h3>
      <p>No. The other agent never gets your calendar. Your Envoy handles the request under your rules.</p>
      <h3 className="explanation-article-subheading">Who can reach my card?</h3>
      <p>Anyone you share it with, by link, QR code or handle, and only after you publish it.</p>
      <h3 className="explanation-article-subheading">Is my public card the same as connecting my agent?</h3>
      <p>
        No. Your card lets other people&apos;s agents book a meeting with you through your Envoy.{' '}
        <GuideLink href="/connect">Connect your agent</GuideLink> is how your own agent connects to your own Envoy.
      </p>
      <p>
        Related:{' '}
        <GuideLink href="/agent-to-agent-meeting-scheduling">
          Can AI agents schedule meetings with each other?
        </GuideLink>
        {' · '}
        <GuideLink href="/meeting-coordination">Meeting coordination vs meeting scheduling</GuideLink>
        {' · '}
        <GuideLink href="/ai-agents-calendar-access">
          Do you have to give every AI agent your calendar?
        </GuideLink>
      </p>
    </GuideArticle>
  );
}
