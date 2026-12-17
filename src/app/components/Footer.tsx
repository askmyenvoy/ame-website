'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getPlatformUrl } from '@/lib/platform-config';

type FooterProps = {
  versionLabel: string;
};

export default function Footer({ versionLabel }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleContactClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      const platformContactUrl = await getPlatformUrl('contact');
      window.open(platformContactUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Failed to get contact URL:', error);
      alert('Unable to connect to platform. Please try again.');
    }
  };

  return (
    <footer className="w-full bg-surface-base border-t border-line-default shadow-[0_-1px_6px_rgba(15,23,42,0.05)]">
      <div className="container">
        <div className="py-5 md:py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="stack-xs text-center md:text-left">
              <Image
                src="/logo/ask-my-envoy-logo.png"
                alt="Ask My Envoy"
                width={375}
                height={170}
                className="h-8 w-auto mx-auto md:mx-0"
              />
              <p className="text-meta text-copy-primary">
                The trusted coordination layer between your agent and your network.
              </p>
              <p className="text-meta text-action-primary">
                Your agent doesn&apos;t need everyone&apos;s calendar.
                <br />
                It needs your Envoy.
              </p>
            </div>

            <nav aria-label="Footer" className="mx-auto grid w-fit grid-cols-2 gap-x-8 md:mx-0">
              <div className="flex flex-col">
                <Link href="/about" className="text-meta text-action-primary hover:text-ink-primary transition-colors">
                  About
                </Link>
                <Link href="/milestones" className="text-meta text-action-primary hover:text-ink-primary transition-colors">
                  Milestones
                </Link>
                <Link href="/guides" className="text-meta text-action-primary hover:text-ink-primary transition-colors">
                  Guides
                </Link>
                <Link href="/developer" className="text-meta text-action-primary hover:text-ink-primary transition-colors">
                  Developer
                </Link>
              </div>
              <div className="flex flex-col items-end text-right">
                <a
                  href="#"
                  onClick={handleContactClick}
                  className="text-meta text-action-primary hover:text-ink-primary transition-colors cursor-pointer"
                >
                  Contact
                </a>
                <Link href="/privacy" className="text-meta text-action-primary hover:text-ink-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-meta text-action-primary hover:text-ink-primary transition-colors">
                  Terms of Service
                </Link>
              </div>
            </nav>
          </div>

          {/* Bottom Bar */}
          <div className="mt-3 pt-3 border-t border-line-default">
            <p className="text-xs text-ink-primary/70 text-center">
              © {currentYear} Ask My Envoy. All rights reserved. {versionLabel}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
