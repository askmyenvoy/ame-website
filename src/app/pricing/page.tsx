import type { Metadata } from 'next';
import { CheckIcon } from '@heroicons/react/24/solid';
import LoginButton from '../components/LoginButton';
import ContactButton from '../components/ContactButton';
import Container from '../components/Container';

const description =
  'Connect your calendar for free, or get your Envoy and pay per booking. Your first 5 bookings are free, no credit card required.';

export const metadata: Metadata = {
  title: 'Pricing',
  description,
  alternates: {
    canonical: 'https://askmyenvoy.com/pricing',
  },
  openGraph: {
    title: 'Pricing | Ask My Envoy',
    description,
    url: 'https://askmyenvoy.com/pricing',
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
    title: 'Pricing | Ask My Envoy',
    description,
    images: ['/og-card.png'],
  },
  robots: 'index, follow',
};

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      {/* Pricing Cards */}
      <section className="section-y section-loose bg-white">
        <Container>
          <h1 className="page-title mb-10 text-center text-ink-primary">Pricing</h1>
          <div className="grid-three items-stretch pt-3">
            <div className="bg-surface-base rounded-2xl p-8 md:p-10 flex flex-col h-full border border-line-default shadow-sm">
              <h2 className="text-card text-ink-primary mb-6">
                Connect your calendar
              </h2>

              <div className="mb-2">
                <span className="text-section text-page font-semibold text-ink-primary">Free</span>
              </div>

              <p className="text-body text-copy-muted mb-6">
                Let approved Envoys book meetings with you.
              </p>

              <p className="text-body text-copy-primary mb-8">
                Connect your calendar once. Your Trust Center decides who can book with you.
              </p>

              <h3 className="text-label font-semibold text-ink-primary mb-4 uppercase ">
                Included:
              </h3>

              <ul className="stack-xs">
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">
                    Your Trust Center controls who can book with you.
                  </span>
                </li>
              </ul>

              <div className="mt-auto pt-10 flow-xs items-center">
                <LoginButton size="large" className="px-10">
                  Connect my calendar
                </LoginButton>
              </div>
            </div>

            <div className="relative flex flex-col h-full">
              <p
                className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-emphasis-primary px-4 py-1.5 text-label font-semibold uppercase text-copy-inverse shadow-sm"
              >
                Recommended
              </p>

              <div className="bg-surface-base rounded-2xl p-8 md:p-10 flex flex-col h-full flex-1 border-2 border-emphasis-primary shadow-md">
              <h2 className="text-card text-ink-primary mb-6">
                Pay per booking
              </h2>

              <div className="mb-2">
                <span className="text-section text-page font-semibold text-ink-primary ">
                  €0.50 / booking
                </span>
              </div>

              <p className="text-body text-copy-muted mb-6">
                First 5 bookings free. No subscription.
              </p>

              <p className="text-body text-copy-primary mb-8">
                Get your Envoy. Your agent asks it to book meetings, under your rules. You pay only for completed bookings.
              </p>

              <h3 className="text-label font-semibold text-ink-primary mb-4 uppercase ">
                Included:
              </h3>

              <ul className="stack-xs">
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">Book, reschedule and cancel meetings</span>
                </li>
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">Google Calendar and Microsoft Outlook</span>
                </li>
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">Across organizations and time zones</span>
                </li>
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">
                    Your Trust Center decides who can book with you
                  </span>
                </li>
              </ul>

              <div className="mt-auto pt-10 flow-xs items-center">
                <LoginButton size="large" className="px-10">
                  Get my Envoy
                </LoginButton>
              </div>
              </div>
            </div>

            <div className="bg-surface-base rounded-2xl p-8 md:p-10 flex flex-col h-full border border-line-default shadow-sm">
              <h2 className="text-card text-ink-primary mb-6">
                For builders
              </h2>

              <div className="mb-2">
                <span className="text-section text-page font-semibold text-ink-primary ">
                  Contact us
                </span>
              </div>

              <p className="text-body text-copy-muted mb-6">
                Priced case by case, based on the meetings your platform brings.
              </p>

              <p className="text-body text-copy-primary mb-8">
                Your platform brings people together. One Envoy books the meeting after they agree to meet, and your users connect their calendar once.
              </p>

              <h3 className="text-label font-semibold text-ink-primary mb-4 uppercase ">
                Included:
              </h3>

              <ul className="stack-xs">
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">One connection for your users</span>
                </li>
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">Your platform stays on its core feature</span>
                </li>
                <li className="row-start-tight">
                  <CheckIcon className="w-5 h-5 text-ink-primary flex-shrink-0 mt-0.5" />
                  <span className="text-body text-copy-primary">Terms agreed with you</span>
                </li>
              </ul>

              <div className="mt-auto pt-10 flow-xs items-center">
                <ContactButton size="large" className="px-10">
                  Get in touch
                </ContactButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="section-y section-standard bg-surface-soft">
        <Container width="read">
          <h2 className="text-section text-center text-ink-primary">
            Frequently asked questions
          </h2>

          <div className="mt-7 w-full divide-y divide-line-default border-y border-line-default text-left">
            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                Can I try Ask My Envoy for free?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                Yes. Your first 5 completed bookings are free. No credit card or billing information is required to get started.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                What happens after my 5 free bookings?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                You continue with Pay per booking. Add credit to your account, starting at €5. Each completed booking is deducted from your balance. You can top up whenever you need.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                How does Pay per booking work?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                You pay €0.50 each time your Envoy completes a booking. No subscription is required, and unsuccessful attempts are not charged.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                Can I get unlimited bookings?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                Yes, as an upgrade. Once you have an Envoy on Pay per booking, you can move to unlimited bookings for €29 a month. You can cancel anytime.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                Can I cancel anytime?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                Yes. There is no long-term commitment. If you cancel the unlimited upgrade, it stays active until the end of your current billing period. With Pay per booking, there is no subscription to cancel.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                What if I only want to connect my calendar?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                You can connect your calendar for free so approved Envoys can book meetings with you. You do not need an Envoy of your own.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                Who can see what&apos;s in my calendar once I connect it?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                Connecting your calendar does not make its contents visible to other people. Approved Envoys only get the information they need to book with you, such as whether you are available at a given time. You control who can book with you through your Trust Center.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                Do people I book with need their own Envoy?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                No. They can connect their calendar for free, without an Envoy of their own. Approved Envoys can then book meetings with them.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                How does my Envoy book with someone else?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                You can invite people you work with through the Trust Center. They connect their calendar and choose to share their availability with your Envoy. They do not need an Envoy of their own, and your Envoy only gets the access they approve.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                Can I have more than one Envoy?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                No. Each email address has one Envoy. If you are a company, you can add more people to your company, and each person gets their own Envoy.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                Which calendars does Ask My Envoy support?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                Ask My Envoy works across Google Calendar and Microsoft Outlook.
              </p>
            </div>

            <div className="py-6">
              <h3 className="text-card text-ink-primary">
                How is pricing for builders set?
              </h3>
              <p className="text-body mt-2 text-copy-primary">
                Case by case, based on the meetings your platform brings. Get in touch and tell us how your platform brings people together.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="section-y section-loose bg-white">
        <Container width="read">
          <div className="max-w-3xl mx-auto rounded-2xl border border-line-default bg-surface-soft p-8 md:p-10 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
            <h2 className="text-section text-ink-primary mb-4">
              Still have a question?
            </h2>
            <p className="text-body text-copy-primary mb-8">
              If the FAQ didn&apos;t cover it, get in touch and we&apos;ll help.
            </p>
            <ContactButton size="large">
              Contact us
            </ContactButton>
          </div>
        </Container>
      </section>
    </div>
  );
}
