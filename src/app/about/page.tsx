import type { Metadata } from 'next';
import Image from 'next/image';
import Button from '../components/Button';
import LoginButton from '../components/LoginButton';
import Container from '../components/Container';

export const metadata: Metadata = {
  title: 'About',
  description:
    "Agents are multiplying and all want calendar access. Ask My Envoy is the trusted layer that lets your agent coordinate without everyone's calendar.",
  alternates: {
    canonical: 'https://askmyenvoy.com/about',
  },
  openGraph: {
    title: 'About | Ask My Envoy',
    description:
      "Agents are multiplying and all want calendar access. Ask My Envoy is the trusted layer that lets your agent coordinate without everyone's calendar.",
    url: 'https://askmyenvoy.com/about',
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
  robots: 'index, follow',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Founder Story Section */}
      <section className="section-y section-standard bg-white">
        <Container width="read">
          <h1 className="page-title mb-6 text-center text-ink-primary">About</h1>
          <div className="mx-auto mb-10 max-w-3xl text-center text-body text-copy-primary stack-sm">
            <p>
              The time and cognitive load required to schedule a meeting between people who have already agreed to meet has always made no sense to me.
            </p>
            <p>
              With AI, I could see a better way to do it. So I decided to build it.
            </p>
          </div>
          <div className="split-layout">
            {/* Founder Image */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-full overflow-hidden">
                <Image
                  src="/assets/ECh_800x800.jpg"
                  alt="Eric Chevallet, Founder & CEO of Ask My Envoy"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Founder Story */}
            <div className="w-full lg:w-1/2">
              <div className="flow-md">
                <h2 className="text-card text-ink-primary">
                  Hi, I'm Eric.
                </h2>
                
                <div className="text-body text-copy-primary stack-sm">
                  <p>
                    I spent my entire career working with clients, teams and partners across companies, countries and time zones. Which also means I&apos;ve spent far too much time either sending &quot;Are you available next Tuesday?&quot; messages or receiving them. And frankly, I hated that part of the job.
                  </p>
                  
                  <p>
                    When AI agents started to emerge, I got curious and wanted to understand agentic systems by building one myself. Scheduling felt like the obvious place to start because it was a problem I knew far too well, and one I thought everyone could relate to.
                  </p>
                  
                  <p>
                    The first time I saw a meeting appear in my calendar without having scheduled it myself, I had a real wow moment.
                  </p>

                  <p>
                    If removing this pain in my butt could create that kind of reaction, it was probably worth doing for everyone else who shares the same pain.
                  </p>
                  
                  <p>
                    Now, my agent asks my Envoy to handle the scheduling. What about yours?
                  </p>
                </div>

                <div className="flow-2xs pt-2">
                  <p className="text-label font-bold text-copy-primary">Eric Chevallet</p>
                  <p className="text-label text-copy-primary">Founder & CEO, Ask My Envoy</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Join Us CTA */}
      <section className="section-y section-standard bg-surface-soft">
        <Container width="read">
          <div className="cta-row justify-center">
            <LoginButton size="large" className="px-10">
              Get your Envoy
            </LoginButton>
            <Button href="/milestones" variant="secondary" className="px-10">
              Explore our milestones
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
