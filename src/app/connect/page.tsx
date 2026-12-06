import type { Metadata } from 'next';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import LoginButton from '../components/LoginButton';
import ConnectorAddressBlock from './ConnectorAddressBlock';
import InlineContactLink from './InlineContactLink';

const connectorAddress = 'https://connect.askmyenvoy.com/mcp';

export const metadata: Metadata = {
  title: 'Connect your agent | Ask My Envoy',
  description:
    'Add Ask My Envoy to your agent as a connector. Your agent asks your Envoy to coordinate meetings with the people in your network, through their Trust Centers.',
  alternates: {
    canonical: 'https://askmyenvoy.com/connect',
  },
  openGraph: {
    title: 'Connect your agent | Ask My Envoy',
    description:
      'Add Ask My Envoy to your agent as a connector. Your agent asks your Envoy to coordinate meetings with the people in your network, through their Trust Centers.',
    images: ['/og-card.png'],
  },
};

export default function ConnectPage() {
  const innerWidths = {
    heading: 'mx-auto max-w-3xl',
    body: 'mx-auto max-w-2xl',
    row: 'mx-auto w-full max-w-3xl',
  };

  return (
    <div className="min-h-screen bg-surface-base">
      <section className="w-full bg-surface-base pt-12 pb-12 md:pt-[72px] md:pb-12">
        <div className="container-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-action-primary">
            Connect your agent
          </p>
          <h1 className={`${innerWidths.heading} mt-4 text-balance text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-ink-primary md:text-[44px] md:leading-[1.12]`}>
            Connect your agent in about three minutes.
          </h1>
          <p className={`${innerWidths.body} mt-5 text-[18px] leading-[1.65] text-copy-primary md:text-[20px]`}>
            Add Ask My Envoy as a connector. Once the people in your network have established the trust
            connection, your agent can ask your Envoy to coordinate with them.
          </p>

          <ConnectorAddressBlock address={connectorAddress} />

          <p className="mt-4 text-sm leading-[1.5] text-copy-primary">
            Setup took about three minutes in our test.
          </p>
        </div>
      </section>

      <section className="w-full border-t border-line-default bg-surface-soft py-12 md:py-16">
        <div className="container-4xl">
          <h2 className="text-center text-[26px] font-bold leading-[1.2] text-ink-primary md:text-[30px]">
            Set up in three steps
          </h2>

          <div className="mx-auto mt-9 w-full max-w-3xl border-t border-line-default">
            <div className="flex gap-6 border-b border-line-default py-6">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                1
              </div>
              <div>
                <p className="text-[19px] font-semibold leading-[1.35] text-ink-primary md:text-[20px]">
                  Add the connector.
                </p>
                <p className="mt-1 text-[16px] leading-[1.65] text-copy-primary md:text-[17px]">
                  In your agent, add Ask My Envoy as a connector and paste the address above.
                </p>
              </div>
            </div>

            <div className="flex gap-6 border-b border-line-default py-6">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                2
              </div>
              <div>
                <p className="text-[19px] font-semibold leading-[1.35] text-ink-primary md:text-[20px]">
                  Answer three questions.
                </p>
                <p className="mt-1 text-[16px] leading-[1.65] text-copy-primary md:text-[17px]">
                  Your agent asks for your plan, your time zone and working hours, and your Envoy
                  address. You see each change first and approve it.
                </p>
              </div>
            </div>

            <div className="flex gap-6 border-b border-line-default py-6">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-action-primary bg-surface-base text-base font-semibold text-action-primary">
                3
              </div>
              <div>
                <p className="text-[19px] font-semibold leading-[1.35] text-ink-primary md:text-[20px]">
                  Connect your calendar once.
                </p>
                <p className="mt-1 text-[16px] leading-[1.65] text-copy-primary md:text-[17px]">
                  Google or Microsoft, on the Ask My Envoy page. It&apos;s the only time you leave the
                  chat.
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-7 grid w-full max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-xl border border-line-default bg-surface-base px-6 py-7">
              <h3 className="item-heading text-ink-primary">Claude</h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-copy-primary md:text-[17px]">
                Add the address above as a connector in Claude.
              </p>
              <span className="mt-4 inline-flex rounded-full bg-action-primary/10 px-3 py-1 text-[13px] font-semibold text-action-primary">
                Works today
              </span>
            </article>

            <article className="rounded-xl border border-line-default bg-surface-base px-6 py-7">
              <h3 className="item-heading text-ink-primary">Grok Bot</h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-copy-primary md:text-[17px]">
                Add the address above as a connector in Grok Bot.
              </p>
              <span className="mt-4 inline-flex rounded-full bg-action-primary/10 px-3 py-1 text-[13px] font-semibold text-action-primary">
                Works today
              </span>
            </article>
          </div>

          <p className="mx-auto mt-6 max-w-[640px] text-center text-[16px] leading-[1.5] text-copy-primary">
            Other agents that support MCP connectors can use the same address. Some agents limit which
            connectors you can add.
          </p>
        </div>
      </section>

      <section className="w-full border-t border-line-default bg-surface-base py-12 md:py-16">
        <div className="container-4xl text-center">
          <h2 className={`${innerWidths.heading} text-[26px] font-bold leading-[1.2] text-ink-primary md:text-[30px]`}>
            Then ask your agent to book a meeting
          </h2>
          <p className={`${innerWidths.body} mt-3 text-[18px] leading-[1.65] text-copy-primary`}>
            Your agent asks your Envoy. Once the people in your network have established the trust
            connection, your Envoy coordinates with each person through their Trust Center. Your agent
            confirms with you before anything is booked.
          </p>
          <p className={`${innerWidths.body} mt-4 text-[18px] leading-[1.65] text-copy-primary`}>
            If someone hasn&apos;t approved your Envoy yet, your Envoy sends them an access request.
            You&apos;ll get times once they accept.
          </p>
        </div>
      </section>

      <section className="w-full border-t border-line-default bg-surface-soft py-12 md:py-16">
        <div className="container-4xl">
          <h2 className={`${innerWidths.heading} text-center text-[26px] font-bold leading-[1.2] text-ink-primary md:text-[30px]`}>
            What your agent can and can&apos;t do
          </h2>

          <div className="mx-auto mt-8 grid w-full max-w-3xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <h3 className="text-[19px] font-semibold leading-[1.35] text-ink-primary md:text-[20px]">
                It can
              </h3>
              <ul className="mt-3 space-y-4">
                <li className="flex items-start gap-3 text-[16px] leading-[1.6] text-copy-primary md:text-[16.5px]">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-action-primary" aria-hidden="true" />
                  <span>Check your setup and who it is acting for.</span>
                </li>
                <li className="flex items-start gap-3 text-[16px] leading-[1.6] text-copy-primary md:text-[16.5px]">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-action-primary" aria-hidden="true" />
                  <span>
                    Set up your plan, working hours and Envoy address, after you approve each change.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-[16px] leading-[1.6] text-copy-primary md:text-[16.5px]">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-action-primary" aria-hidden="true" />
                  <span>See who is in your network and who it can book.</span>
                </li>
                <li className="flex items-start gap-3 text-[16px] leading-[1.6] text-copy-primary md:text-[16.5px]">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-action-primary" aria-hidden="true" />
                  <span>
                    Ask your Envoy to coordinate a meeting with people in your network, once the trust
                    connection is established, then confirm with you before booking.
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[19px] font-semibold leading-[1.35] text-ink-primary md:text-[20px]">
                It can&apos;t
              </h3>
              <ul className="mt-3 space-y-4">
                <li className="flex items-start gap-3 text-[16px] leading-[1.6] text-copy-primary md:text-[16.5px]">
                  <XMarkIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#8A8FA3]" aria-hidden="true" />
                  <span>Book with someone who hasn&apos;t approved your Envoy in their Trust Center.</span>
                </li>
                <li className="flex items-start gap-3 text-[16px] leading-[1.6] text-copy-primary md:text-[16.5px]">
                  <XMarkIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#8A8FA3]" aria-hidden="true" />
                  <span>
                    Go around a person&apos;s Trust Center. Your agent asks your Envoy, and only after
                    the trust connection is in place.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-[16px] leading-[1.6] text-copy-primary md:text-[16.5px]">
                  <XMarkIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#8A8FA3]" aria-hidden="true" />
                  <span>Change settings without your yes.</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-9 text-center">
            <Link
              href="/trust-and-control"
              className="text-base font-semibold text-action-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft"
            >
              Read how Trust &amp; Control works →
            </Link>
          </p>
        </div>
      </section>

      <section className="w-full border-t border-line-default bg-surface-base py-12 md:py-16">
        <div className="container-4xl">
          <h2 className={`${innerWidths.heading} text-center text-[26px] font-bold leading-[1.2] text-ink-primary md:text-[30px]`}>
            If something looks off
          </h2>

          <div className="mx-auto mt-7 w-full max-w-3xl divide-y divide-line-default border-y border-line-default text-left">
            <div className="py-6">
              <h3 className="text-[18px] font-semibold leading-[1.35] text-ink-primary">
                I opened the address in my browser and saw code.
              </h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-copy-primary">
                That&apos;s expected. The address is for your agent, not for a browser. Add it to your
                agent as a connector instead of opening it.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-[18px] font-semibold leading-[1.35] text-ink-primary">
                My agent won&apos;t let me add a connector.
              </h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-copy-primary">
                Some agents limit which connectors you can add. If yours does, use your Envoy in the app
                below. Still stuck? <InlineContactLink>Contact us.</InlineContactLink>
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-[18px] font-semibold leading-[1.35] text-ink-primary">
                Someone hasn&apos;t approved my Envoy yet.
              </h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-copy-primary">
                Your Envoy sends them an access request. You&apos;ll get times once they accept.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-[18px] font-semibold leading-[1.35] text-ink-primary">
                Can my agent change my settings on its own?
              </h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-copy-primary">
                No. It shows you each change first and applies it after your yes.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-[18px] font-semibold leading-[1.35] text-ink-primary">
                Do the people I meet need an Envoy?
              </h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-copy-primary">
                No. They can connect a calendar and manage their own Trust Center.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-t border-line-default bg-surface-soft py-12 md:py-16">
        <div className="container-4xl text-center">
          <h2 className={`${innerWidths.heading} text-[26px] font-bold leading-[1.2] text-ink-primary md:text-[30px]`}>
            No agent? Use your Envoy in the app.
          </h2>
          <p className={`${innerWidths.body} mt-2 text-[18px] leading-[1.6] text-copy-primary`}>Same Envoy, same rules.</p>
          <div className="mt-6">
            <LoginButton
              variant="light"
              size="large"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-soft"
            >
              Get my Envoy
            </LoginButton>
          </div>
        </div>
      </section>
    </div>
  );
}
