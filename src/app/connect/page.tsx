import type { Metadata } from 'next';
import { Check, X } from 'lucide-react';
import Link from 'next/link';
import LoginButton from '../components/LoginButton';
import InlineContactLink from './InlineContactLink';
import MonoChip from '../components/layer/MonoChip';
import StartChoice from '../components/layer/StartChoice';
import Container from '../components/Container';

const connectorAddress = 'https://connect.askmyenvoy.com/mcp';

export const metadata: Metadata = {
  title: 'Connect your agent',
  description:
    'Add Ask My Envoy to your agent as a connector, answer three questions and connect your calendar once. Then just ask your agent to book the meeting.',
  alternates: { canonical: 'https://askmyenvoy.com/connect' },
  openGraph: {
    title: 'Connect your agent | Ask My Envoy',
    description:
      'Add Ask My Envoy to your agent as a connector, answer three questions and connect your calendar once. Then just ask your agent to book the meeting.',
    url: 'https://askmyenvoy.com/connect',
    type: 'website',
    siteName: 'Ask My Envoy',
    locale: 'en_US',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: "Ask My Envoy. Your agent does not need everyone's calendar. It needs your Envoy." }],
  },
};

export default function ConnectPage() {
  return (
    <div>
      <section className="section-y bg-white">
        <Container>
          <h1 className="page-title text-center text-ink-primary">Connect your agent</h1>
          <p className="mx-auto mt-6 max-w-3xl text-center text-card text-ink-primary">Connect your agent in a few minutes.</p>
          <p className="mx-auto mt-4 max-w-3xl text-center text-body text-copy-primary">
            Add Ask My Envoy as a connector. Once the people in your network have established the trust connection, your agent can ask your Envoy to coordinate with them.
          </p>
        </Container>
        <Container className="mt-10">
          <div id="connector" className="card-dark">
            <p className="text-label font-semibold uppercase text-on-dark-muted">Connector address</p>
            <div className="mt-4"><MonoChip value={connectorAddress} /></div>
            <p className="mt-4 text-label text-on-dark-muted">
              Paste this address into your agent as a connector. It isn&apos;t a web page: if you open it in a browser you&apos;ll see a short line of technical text, and that&apos;s expected.
            </p>
            <p className="mt-3 text-label text-on-dark-muted">
              Learn <Link href="/articles/what-is-an-mcp-connector" className="underline hover:text-white">what an MCP connector is</Link> and how to add one to your AI app.
            </p>
            <p className="mt-3 text-label text-on-dark-muted">Setup took about three minutes in our test.</p>
          </div>
          <p className="mt-8 text-center text-label text-copy-muted">Your agent → Your Envoy (Your rules) → Their Trust Center.</p>
        </Container>
      </section>

      <section id="setup" className="section-y bg-white">
        <Container width="read">
          <h2 className="text-section text-center text-ink-primary">Set up in three steps</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            <li><p className="font-display text-card text-ink-primary">1. Add the connector.</p><p className="mt-2 text-copy-primary">In your agent, add Ask My Envoy as a connector and paste the address above.</p></li>
            <li><p className="font-display text-card text-ink-primary">2. Answer three questions.</p><p className="mt-2 text-copy-primary">Your agent asks for your plan, your time zone and working hours, and your Envoy address. You see each change first and approve it.</p></li>
            <li><p className="font-display text-card text-ink-primary">3. Connect your calendar once.</p><p className="mt-2 text-copy-primary">Google or Microsoft, on the Ask My Envoy page. It&apos;s the only time you leave the chat.</p></li>
          </ol>
          <p className="mx-auto mt-8 max-w-3xl text-center text-copy-primary">
            Other agents that support MCP connectors can use the same address. Some agents limit which connectors you can add.
          </p>
          <p className="mt-8 text-center">
            <Link href="/articles/google-calendar-mcp-for-scheduling" className="font-semibold text-action-primary hover:underline">
              Using a Google Calendar MCP server? See what it does and what it doesn&apos;t →
            </Link>
          </p>
        </Container>
      </section>

      <section className="section-y band-paper">
        <Container width="read" className="text-center">
          <h2 className="text-section text-ink-primary">Then ask your agent to book a meeting</h2>
          <p className="mx-auto mt-4 max-w-3xl text-body text-copy-primary">
            Your agent asks your Envoy. Once the people in your network have established the trust connection, your Envoy coordinates with each person through their Trust Center. Your agent confirms with you before anything is booked.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-body text-copy-primary">
            If someone hasn&apos;t approved your Envoy yet, your Envoy sends them an access request. You&apos;ll get times once they accept.
          </p>
          <div className="mx-auto mt-8 max-w-lg rounded-[20px] border border-line-default bg-white p-6 text-left" aria-hidden="true">
            <p className="text-label font-semibold uppercase text-copy-primary">Illustration</p>
            <p className="mt-4 rounded-2xl bg-surface-soft px-4 py-3 text-ink-primary">Book 30 minutes with Alex next week.</p>
            <p className="mt-3 rounded-2xl bg-action-primary/10 px-4 py-3 text-ink-primary">Your Envoy found three times that work. Which one?</p>
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container width="read">
          <h2 className="text-section text-center text-ink-primary">What your agent can and can&apos;t do</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-card text-ink-primary">It can</h3>
              <ul className="mt-4 space-y-3 text-copy-primary">
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 text-ink-primary" aria-hidden="true" />Check your setup and who it is acting for.</li>
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 text-ink-primary" aria-hidden="true" />Set up your plan, working hours and Envoy address, after you approve each change.</li>
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 text-ink-primary" aria-hidden="true" />See who is in your network and who it can book.</li>
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 text-ink-primary" aria-hidden="true" />Ask your Envoy to coordinate a meeting with people in your network, once the trust connection is established, then confirm with you before booking.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-card text-ink-primary">It can&apos;t</h3>
              <ul className="mt-4 space-y-3 text-copy-primary">
                <li className="flex gap-2"><X className="mt-1 h-4 w-4 text-action-primary" aria-hidden="true" />Book with someone who hasn&apos;t approved your Envoy in their Trust Center.</li>
                <li className="flex gap-2"><X className="mt-1 h-4 w-4 text-action-primary" aria-hidden="true" />Go around a person&apos;s Trust Center. Your agent asks your Envoy, and only after the trust connection is in place.</li>
                <li className="flex gap-2"><X className="mt-1 h-4 w-4 text-action-primary" aria-hidden="true" />Change settings without your yes.</li>
              </ul>
            </div>
          </div>
          <p className="mt-8 text-center">
            <Link href="/trust-center" className="font-semibold text-action-primary hover:underline">Read how the Trust Center works →</Link>
          </p>
        </Container>
      </section>

      <section className="section-y section-standard bg-surface-soft">
        <Container width="read">
          <h2 className="text-section text-center text-ink-primary">Frequently asked questions</h2>
          <div className="mt-7 w-full divide-y divide-line-default border-y border-line-default text-left">
            <div className="py-6">
              <h3 className="text-card text-ink-primary">I opened the address in my browser and saw code.</h3>
              <p className="text-body mt-2 text-copy-primary">That&apos;s expected. The address is for your agent, not for a browser. Add it to your agent as a connector instead of opening it.</p>
              <p className="text-body mt-2 text-copy-primary">Read <Link href="/articles/what-is-an-mcp-connector" className="font-semibold text-action-primary hover:underline">what an MCP connector is and why it doesn&apos;t open in a browser</Link>.</p>
            </div>
            <div className="py-6">
              <h3 className="text-card text-ink-primary">My agent won&apos;t let me add a connector.</h3>
              <p className="text-body mt-2 text-copy-primary">Some agents limit which connectors you can add. If yours does, use your Envoy in the app below. Still stuck? <InlineContactLink>Contact us.</InlineContactLink></p>
            </div>
            <div className="py-6">
              <h3 className="text-card text-ink-primary">Someone hasn&apos;t approved my Envoy yet.</h3>
              <p className="text-body mt-2 text-copy-primary">Your Envoy sends them an access request. You&apos;ll get times once they accept.</p>
            </div>
            <div className="py-6">
              <h3 className="text-card text-ink-primary">Can my agent change my settings on its own?</h3>
              <p className="text-body mt-2 text-copy-primary">No. It shows you each change first and applies it after your yes.</p>
            </div>
            <div className="py-6">
              <h3 className="text-card text-ink-primary">Do the people I meet need an Envoy?</h3>
              <p className="text-body mt-2 text-copy-primary">No. They can connect a calendar and manage their own Trust Center.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container width="read" className="text-center">
          <h2 className="text-section text-ink-primary">No agent? Use your Envoy in the app.</h2>
          <p className="mt-3 text-body text-copy-primary">Same Envoy, same rules.</p>
          <div className="mt-6"><LoginButton className="!h-[52px] !rounded-xl">Get my Envoy</LoginButton></div>
        </Container>
      </section>

      <StartChoice currentPath="/connect" />
    </div>
  );
}
