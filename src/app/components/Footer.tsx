'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getPlatformUrl } from '@/lib/platform-config';
import Container from './Container';

type FooterProps = {
  versionLabel: string;
};

type FooterLink = {
  label: string;
  href: string;
  contact?: boolean;
};

const linkColumns: FooterLink[][] = [
  [
    { label: 'About', href: '/about' },
    { label: 'Milestones', href: '/milestones' },
    { label: 'Guides', href: '/guides' },
    { label: 'Developer', href: '/developer' },
  ],
  [
    { label: 'Contact', href: '#', contact: true },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
];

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
      <Container className="pt-6 pb-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Image
              src="/logo/ask-my-envoy-logo-white.svg"
              alt="Ask My Envoy"
              width={1000}
              height={179}
              className="h-8 w-auto"
            />
            <p className="mt-3 max-w-xs text-label leading-tight">
              Your agent doesn&apos;t need everyone&apos;s calendar.
              <br />
              It needs your Envoy.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 sm:gap-x-20">
            {linkColumns.map((column) => (
              <ul key={column[0].label} className="space-y-2 text-label leading-none">
                {column.map((link) => (
                  <li key={link.label}>
                    {link.contact ? (
                      <a href={link.href} onClick={handleContactClick} className="text-label leading-none hover:text-white focus-ring">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-label leading-none hover:text-white focus-ring">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-center text-label">
            © {currentYear} Ask My Envoy. All rights reserved. {versionLabel}
          </p>
        </div>
      </Container>
    </footer>
  );
}
