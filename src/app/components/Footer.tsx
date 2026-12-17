'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getPlatformUrl } from '@/lib/platform-config';
import Container from './Container';

type FooterProps = {
  versionLabel: string;
};

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Your agent · Connect', href: '/connect' },
      { label: 'Your Envoy card', href: '/envoy-card' },
      { label: 'Trust & Control', href: '/trust-and-control' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Get started', href: '/getting-started' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Developer', href: '/developer' },
      { label: 'Connector address', href: '/connect#connector' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'All guides', href: '/guides' },
      { label: 'Can AI agents schedule meetings with each other?', href: '/agent-to-agent-meeting-scheduling' },
      { label: "How can someone's AI agent book a meeting with you?", href: '/how-can-an-ai-agent-book-a-meeting-with-you' },
      { label: 'En français', href: '/guides#fr' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Milestones', href: '/milestones' },
      { label: 'Contact', href: '#', contact: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
] as const;

export default function Footer({ versionLabel }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleContactClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    try {
      const platformContactUrl = await getPlatformUrl('contact');
      window.open(platformContactUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Failed to get contact URL:', error);
      alert('Unable to connect to platform. Please try again.');
    }
  };

  return (
    <footer className="bg-night-800 text-on-dark-muted">
      <div className="border-b border-white/10">
        <Container className="text-center">
          <p className="text-page text-white">
            Your agent doesn&apos;t need everyone&apos;s calendar.{' '}
            <span className="text-emphasis-primary">It needs your Envoy.</span>
          </p>
        </Container>
      </div>
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-label font-semibold text-white">{column.title}</p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {'contact' in link && link.contact ? (
                      <a href={link.href} onClick={handleContactClick} className="text-label hover:text-white focus-ring">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-label hover:text-white focus-ring">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Image
              src="/logo/ask-my-envoy-logo-white.svg"
              alt="Ask My Envoy"
              width={1032}
              height={287}
              className="h-8 w-auto"
            />
            <p className="mt-3 max-w-sm text-label">
              The trusted coordination layer between your agent and your network.
            </p>
          </div>
          <p className="text-label text-on-dark-muted">
            © {currentYear} Ask My Envoy. All rights reserved. {versionLabel}
          </p>
        </div>
      </Container>
    </footer>
  );
}
