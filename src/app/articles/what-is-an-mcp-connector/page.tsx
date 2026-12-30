import {
  GuideArticle,
  GuideCode,
  GuideExternalLink,
  GuideLink,
  GuideSources,
  buildGuideArticleMetadata,
  type GuideArticleConfig,
} from '../../components/GuideArticle';
import GuideCopyUrl, { GuideCodeBlock } from '../../components/GuideCopyUrl';

const connectorAddress = 'https://connect.askmyenvoy.com/mcp';
const publicCardAddress = 'https://mcp.askmyenvoy.com/mcp';
const published = '2026-12-29';

const article = {
  headline: 'What is an MCP connector, and how do you add one?',
  seoTitle: 'What is an MCP connector? How to add one | Ask My Envoy',
  description:
    "Opened an MCP connector URL in your browser? Learn what a connector is, why it's meant for AI agents, and how to add one to your AI app.",
  canonical: 'https://askmyenvoy.com/articles/what-is-an-mcp-connector',
  datePublished: published,
  dateModified: published,
  authorName: 'Eric Chevallet',
  structuredData: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://askmyenvoy.com/articles/what-is-an-mcp-connector#article',
        headline: 'What is an MCP connector, and how do you add one?',
        description:
          "Opened an MCP connector URL in your browser? Learn what a connector is, why it's meant for AI agents, and how to add one to your AI app.",
        datePublished: published,
        dateModified: published,
        inLanguage: 'en-US',
        author: {
          '@type': 'Person',
          name: 'Eric Chevallet',
        },
        publisher: {
          '@id': 'https://askmyenvoy.com/about#organization',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://askmyenvoy.com/articles/what-is-an-mcp-connector',
        },
        image: 'https://askmyenvoy.com/og-card.png',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://askmyenvoy.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Articles',
            item: 'https://askmyenvoy.com/articles',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'What is an MCP connector, and how do you add one?',
            item: 'https://askmyenvoy.com/articles/what-is-an-mcp-connector',
          },
        ],
      },
    ],
  },
} satisfies GuideArticleConfig;

export const metadata = buildGuideArticleMetadata(article);

export default function WhatIsAnMcpConnectorPage() {
  return (
    <GuideArticle config={article}>
      <p>
        <strong>
          You opened a connector address. It&apos;s meant for your AI agent, not your browser.
        </strong>{' '}
        Your browser doesn&apos;t have the sign-in token this address requires. The address also uses a protocol made
        for software, so opening it directly in a browser returns an error as raw JSON data. This doesn&apos;t mean the
        address is broken.
      </p>
      <p>
        To use it, copy the full address below, including <GuideCode>/mcp</GuideCode> at the end, and add it inside your
        AI app as a connector.
      </p>
      <p>
        <GuideCopyUrl value={connectorAddress} />
      </p>
      <p>
        <GuideLink href="#add-a-connector">Go to the steps for adding a connector</GuideLink>
        {' · '}
        <GuideLink href="#claude">Claude</GuideLink>
        {' · '}
        <GuideLink href="#chatgpt">ChatGPT</GuideLink>
        {' · '}
        <GuideLink href="#grok">Grok</GuideLink>
        {' · '}
        <GuideLink href="#claude-code">Claude Code</GuideLink>
        {' · '}
        <GuideLink href="#cursor">Cursor</GuideLink>
        {' · '}
        <GuideLink href="#vs-code">VS Code</GuideLink>
      </p>

      <h2 className="text-section">What is an MCP connector?</h2>
      <p>
        A connector gives your AI agent access to another service. MCP (Model Context Protocol) is a standard way for an
        AI app to connect to such services. An MCP server offers tools that your agent can call, and the connector
        address tells your AI app where to find that server.
      </p>
      <p>
        An MCP server address is not a web page. It reads requests from an AI app and sends back structured data, so
        there is nothing for a person to read in a browser.
      </p>

      <h2 className="text-section">What happens when you add a connector</h2>
      <p>For the Ask My Envoy Connect address above, adding a connector works like this:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>You paste the address into your AI app.</li>
        <li>
          You sign in to Ask My Envoy once and approve the access requested. Your AI app does not get your password.
        </li>
        <li>
          Your AI app receives a token. A token is a digital pass that tells Ask My Envoy your app is acting for you.
        </li>
        <li>
          Your AI app finds the tools the connector offers. When you ask your agent to do something, it can call those
          tools under your rules.
        </li>
      </ol>
      <p>
        Sign-in is required because your agent acts for you. The connector needs to know which account to use and whose
        Envoy it is talking to. A browser that only opens the address doesn&apos;t go through this sign-in.
      </p>

      <h2 className="text-section">How this works with Ask My Envoy</h2>
      <p>
        Through Connect, your agent asks your Envoy. You connect your own calendar to Ask My Envoy once, and your agent
        doesn&apos;t get your calendar. Your Envoy coordinates with people in your network once the trust connection is
        established, and your agent confirms with you before anything is booked.
      </p>
      <p>
        Each person sets the rules in their <GuideLink href="/trust-center">Trust Center</GuideLink>: who can reach
        them, what they share and who they trust. Your agent can&apos;t go around a person&apos;s Trust Center.
      </p>

      <h2 id="add-a-connector" className="text-section">
        Add a connector to your AI app
      </h2>
      <p>
        Choose your AI app below. These steps use <GuideCode>{connectorAddress}</GuideCode>, which needs you to sign in
        with your Ask My Envoy account.
      </p>

      <h2 id="claude" className="text-section">
        Claude
      </h2>
      <h3 className="text-card">Add Ask My Envoy to Claude</h3>
      <p>These steps show Claude on the web.</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Open <strong>Plugins</strong> in Claude&apos;s sidebar (
          <GuideExternalLink href="https://claude.ai/plugins">claude.ai/plugins</GuideExternalLink>).
        </li>
        <li>
          Select <strong>Add</strong>, then <strong>Add custom connector</strong>.
        </li>
        <li>
          On the first screen, paste <GuideCode>{connectorAddress}</GuideCode> in <strong>Server URL</strong> and select{' '}
          <strong>Continue</strong>. Claude shows a notice that Anthropic hasn&apos;t verified this connector.
          That&apos;s standard for any custom connector you add yourself, so you can continue. On the second screen, the
          name is prefilled as &quot;Askmyenvoy MCP&quot;. You can rename it &quot;Ask My Envoy&quot;.
        </li>
        <li>
          Under <strong>Sign-in method</strong>, <strong>OAuth</strong> is already detected, and{' '}
          <strong>OAuth client</strong> shows <strong>Automatic registration</strong>. Leave both as they are.
        </li>
        <li>
          Leave <strong>Other options</strong> (<strong>Add extra header</strong>) as it is.
        </li>
        <li>
          Select <strong>Add</strong>.
        </li>
        <li>
          Claude opens the Ask My Envoy sign-in page. Sign in and approve access. If you close it, select{' '}
          <strong>Connect</strong> on the connector&apos;s page later.
        </li>
        <li>Once you&apos;re signed in, the connector is ready to use.</li>
      </ol>

      <h3 className="text-card">Claude Team and Enterprise</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          <strong>Owner:</strong> Add the custom connector for your organization in{' '}
          <GuideExternalLink href="https://claude.ai/admin-settings/connectors">
            Organization settings &gt; Connectors
          </GuideExternalLink>
          , using <GuideCode>{connectorAddress}</GuideCode>.
        </li>
        <li>
          <strong>Each member:</strong> Find the organization&apos;s connector in your Claude account and connect it
          with your own Ask My Envoy account.
        </li>
      </ol>

      <h3 className="text-card">Turn on the connector in a Claude chat</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          In a chat, select <strong>+</strong> in the lower left of the message box.
        </li>
        <li>
          Select <strong>Plugins</strong>, then <strong>Connectors</strong>.
        </li>
        <li>Turn on the switch for Ask My Envoy. Each connector has its own switch.</li>
      </ol>

      <h3 className="text-card">Remove the connector from Claude</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Open the connector&apos;s page in Claude.</li>
        <li>
          Select <strong>More options (…)</strong> &gt; <strong>Remove</strong> &gt; <strong>Delete</strong>.
        </li>
      </ol>

      <h2 id="chatgpt" className="text-section">
        ChatGPT
      </h2>
      <p>
        ChatGPT custom connectors need a <strong>Business or Enterprise</strong> plan, and you add them on ChatGPT web.
        Workspace admins and owners, or members with permission, can create them.
      </p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Open <GuideExternalLink href="https://chatgpt.com/plugins">ChatGPT Plugins</GuideExternalLink> on the web, in
          your workspace.
        </li>
        <li>
          Select the plus button, then <strong>Add custom MCP server</strong>.
        </li>
        <li>
          Enter a name, such as &quot;Ask My Envoy&quot;, and enter <GuideCode>{connectorAddress}</GuideCode> as the
          server URL.
        </li>
        <li>
          Set authentication to <strong>OAuth</strong>.
        </li>
        <li>Read the risk warning, accept it and create the plugin.</li>
        <li>Install the plugin and sign in to your Ask My Envoy account when asked.</li>
        <li>
          Start a new conversation, use <strong>@</strong> to select the plugin and write your request.
        </li>
      </ol>

      <h2 id="grok" className="text-section">
        Grok
      </h2>
      <h3 className="text-card">Add Ask My Envoy to Grok</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Sign in to Grok and open{' '}
          <GuideExternalLink href="https://grok.com/connectors">grok.com/connectors</GuideExternalLink>.
        </li>
        <li>
          Select <strong>New Connector</strong>, then <strong>Custom</strong>.
        </li>
        <li>
          Enter <GuideCode>{connectorAddress}</GuideCode>.
        </li>
        <li>Sign in to Ask My Envoy and approve access.</li>
        <li>Start a conversation and ask Grok to use Ask My Envoy.</li>
      </ol>

      <h3 className="text-card">Grok Bot</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          In the Grok Bot desktop app, open <strong>Connect apps</strong> at the bottom of the sidebar.
        </li>
        <li>
          Add a custom connector for a remote server, using <GuideCode>{connectorAddress}</GuideCode> as the server URL.
        </li>
        <li>Sign in to Ask My Envoy in your browser when asked.</li>
      </ol>

      <h2 className="text-section">Developer tools</h2>
      <h3 id="claude-code" className="text-card">
        Claude Code
      </h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          In your terminal, run:
          <GuideCodeBlock>{`claude mcp add --transport http askmyenvoy --scope user ${connectorAddress}`}</GuideCodeBlock>
          <GuideCode>--scope user</GuideCode> makes the connector available in all your projects, only for you.
        </li>
        <li>
          Start the sign-in:
          <GuideCodeBlock>claude mcp login askmyenvoy</GuideCodeBlock>
          Sign in to Ask My Envoy in your browser and approve access.
        </li>
        <li>
          Start Claude Code and enter <GuideCode>/mcp</GuideCode> to check the connector.
        </li>
      </ol>
      <p>
        If you already added the connector on claude.ai, Claude Code can also use it when you&apos;re signed in to Claude
        Code with your Claude account.
      </p>

      <h3 id="cursor" className="text-card">
        Cursor
      </h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Open or create <GuideCode>~/.cursor/mcp.json</GuideCode>.
        </li>
        <li>
          Add the following. If the file already has <GuideCode>mcpServers</GuideCode>, add only the{' '}
          <GuideCode>&quot;askmyenvoy&quot;</GuideCode> entry inside it.
          <GuideCodeBlock>{`{
  "mcpServers": {
    "askmyenvoy": {
      "url": "https://connect.askmyenvoy.com/mcp"
    }
  }
}`}</GuideCodeBlock>
        </li>
        <li>Save the file and restart Cursor.</li>
        <li>Make sure the server is enabled in Cursor.</li>
        <li>Sign in to Ask My Envoy when Cursor asks.</li>
      </ol>

      <h3 id="vs-code" className="text-card">
        VS Code
      </h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Open or create <GuideCode>~/.copilot/mcp-config.json</GuideCode>. If the <GuideCode>COPILOT_HOME</GuideCode>{' '}
          environment variable is set, use <GuideCode>$COPILOT_HOME/mcp-config.json</GuideCode> instead.
        </li>
        <li>
          Add the following, merging the entry if the file already exists.
          <GuideCodeBlock>{`{
  "mcpServers": {
    "askMyEnvoy": {
      "type": "http",
      "url": "https://connect.askmyenvoy.com/mcp",
      "tools": ["*"]
    }
  }
}`}</GuideCodeBlock>
        </li>
        <li>Save the file and enable the server in VS Code.</li>
        <li>Open a local project, use Copilot and sign in to Ask My Envoy when VS Code asks.</li>
        <li>Ask Copilot to use the server by name.</li>
      </ol>

      <h2 className="text-section">Look up a public Envoy Card</h2>
      <p>
        To let your agent look up someone&apos;s public Envoy Card, use the separate address{' '}
        <GuideCode>{publicCardAddress}</GuideCode>. This is the connector in the{' '}
        <GuideExternalLink href="https://claude.ai/directory/ask-my-envoy">Ask My Envoy listing</GuideExternalLink> in the
        Claude Directory. For connecting your own Envoy, use <GuideCode>{connectorAddress}</GuideCode>.
      </p>

      <h2 id="troubleshooting" className="text-section">
        Troubleshooting
      </h2>
      <h3 className="text-card">I opened the link and saw a JSON error</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Copy the full address, <GuideCode>{connectorAddress}</GuideCode>.
        </li>
        <li>Add it inside your AI app using the steps for your app above.</li>
        <li>Sign in on the Ask My Envoy page that your AI app opens.</li>
      </ol>

      <h3 className="text-card">I can&apos;t add a custom connector</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          <strong>Claude Team or Enterprise:</strong> Ask an Owner or Primary Owner to add the connector for your
          organization.
        </li>
        <li>
          <strong>ChatGPT:</strong> Use ChatGPT on the web and check that you&apos;re in the right workspace. Ask a
          workspace admin or owner to add the server or grant you permission.
        </li>
        <li>
          <strong>Cursor or VS Code:</strong> If your organization blocks the server, ask your administrator.
        </li>
        <li>
          If your AI app still limits which connectors you can add, you can use your Envoy directly in the Ask My Envoy
          app. See <GuideLink href="/connect">Connect your agent</GuideLink>.
        </li>
      </ol>

      <h3 className="text-card">Claude says I already have a connector with this URL</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Open <GuideExternalLink href="https://claude.ai/plugins">Plugins</GuideExternalLink> in Claude.
        </li>
        <li>Find the existing connector and use that one.</li>
      </ol>

      <h3 className="text-card">The address or sign-in settings in Claude are wrong</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Open the connector&apos;s page in Claude and select <strong>More options (…)</strong> &gt;{' '}
          <strong>Remove</strong> &gt; <strong>Delete</strong>. These settings can&apos;t be edited after adding the
          connector.
        </li>
        <li>
          <GuideLink href="#claude">Add the connector again</GuideLink> with the correct address.
        </li>
      </ol>

      <h3 className="text-card">The sign-in page doesn&apos;t open or sign-in fails</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          <strong>Claude:</strong> Check your internet connection and sign in again from the connector&apos;s page.
        </li>
        <li>
          <strong>Claude:</strong> If sign-in fails, disconnect the connector and connect again in a private window, with
          other Claude tabs closed.
        </li>
        <li>
          <strong>ChatGPT:</strong> Open the plugin in your ChatGPT settings and connect your Ask My Envoy account
          again.
        </li>
        <li>
          <strong>Claude Code:</strong> Run <GuideCode>claude mcp login askmyenvoy</GuideCode> in your terminal. If the
          browser doesn&apos;t open, copy the sign-in URL Claude Code provides and open it manually. Use that sign-in
          URL, not the connector address.
        </li>
        <li>
          <strong>VS Code:</strong> Open the server&apos;s actions in VS Code and restart its authentication.
        </li>
      </ol>

      <h3 className="text-card">Ask My Envoy doesn&apos;t appear or doesn&apos;t work in a chat</h3>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          <strong>Claude:</strong> In the chat, select <strong>+</strong> &gt; <strong>Plugins</strong> &gt;{' '}
          <strong>Connectors</strong> and turn on the switch for Ask My Envoy.
        </li>
        <li>
          <strong>ChatGPT:</strong> Make sure the plugin is installed. Refresh the connection in{' '}
          <GuideExternalLink href="https://chatgpt.com/plugins">ChatGPT Plugins</GuideExternalLink>, then start a new
          conversation and select the plugin with <strong>@</strong>.
        </li>
        <li>
          <strong>Grok:</strong> Start a conversation and ask Grok to use Ask My Envoy. If the address changed, remove
          the old connector and add a new one.
        </li>
        <li>
          <strong>Claude Code:</strong> Run <GuideCode>/mcp</GuideCode> and check that the server is enabled. On Claude
          Code v2.1.284 or later, <GuideCode>/mcp reconnect all</GuideCode> retries servers that failed or need sign-in.
        </li>
        <li>
          <strong>Cursor:</strong> Save the file, restart Cursor and make sure the server is enabled.
        </li>
        <li>
          <strong>VS Code:</strong> Make sure Copilot is selected and the server is enabled, then restart the server.
        </li>
      </ol>

      <h2 className="text-section">What happens next</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>
          Answer the three questions your agent asks: your plan, your time zone and working hours, and your Envoy
          address. You see each change first and approve it.
        </li>
        <li>Connect your calendar once, Google or Microsoft, on the Ask My Envoy page.</li>
        <li>
          Ask your agent to book a meeting, for example: &quot;Book 30 minutes with Alex next week.&quot; Your Envoy
          coordinates with people who have established the trust connection. Your agent confirms with you before anything
          is booked.
        </li>
      </ol>
      <p>
        If someone hasn&apos;t approved your Envoy yet, your Envoy sends them an access request. You&apos;ll get times
        once they accept.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <GuideLink href="/connect">Connect your agent</GuideLink>: see what your agent can and can&apos;t do.
        </li>
        <li>
          <GuideLink href="/trust-center">Trust Center</GuideLink>: manage who can reach you, what you share and who you
          trust.
        </li>
      </ul>
      <p>
        Related:{' '}
        <GuideLink href="/articles/google-calendar-mcp-for-scheduling">
          Google Calendar MCP for scheduling: what it does and what it doesn&apos;t
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/chatgpt-google-calendar-safety">
          Is it safe to connect ChatGPT to Google Calendar?
        </GuideLink>
        {' · '}
        <GuideLink href="/articles/can-claude-send-calendar-invites">Can Claude send calendar invites?</GuideLink>
      </p>

      <GuideSources
        checked="December 29, 2026"
        items={[
          {
            label: 'Claude docs: Add a custom connector',
            href: 'https://claude.com/docs/connectors/custom/add-unlisted',
          },
          {
            label: 'Claude docs: Get started with connectors',
            href: 'https://claude.com/docs/connectors/getting-started',
          },
          {
            label: 'OpenAI Help Center: Connecting custom MCP servers in ChatGPT',
            href: 'https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt',
          },
          {
            label: 'Grok docs: connectors',
            href: 'https://docs.grok.com/grok/connectors',
          },
          {
            label: 'Grok Bot docs: connect apps',
            href: 'https://docs.grok.com/grok-bot/computer-and-apps',
          },
          {
            label: 'Claude Code docs: MCP',
            href: 'https://code.claude.com/docs/en/mcp',
          },
          {
            label: 'Cursor docs: MCP',
            href: 'https://cursor.com/docs/mcp',
          },
          {
            label: 'VS Code docs: MCP servers',
            href: 'https://code.visualstudio.com/docs/agent-customization/mcp-servers/',
          },
        ]}
      />
    </GuideArticle>
  );
}
