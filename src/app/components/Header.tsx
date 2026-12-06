'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import LoginButton from './LoginButton';
import { explanationPagePaths } from '@/lib/explanation-pages';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const pathname = usePathname();
  const isExplanationPage = explanationPagePaths.includes(
    pathname as (typeof explanationPagePaths)[number],
  );

  if (isExplanationPage) {
    return (
      <header className="w-full bg-surface-base border-b border-line-default shadow-[0_3px_10px_rgba(15,23,42,0.08)] sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center h-16">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center">
                <Image
                  src="/logo/ask-my-envoy-logo.png"
                  alt="Ask My Envoy"
                  width={375}
                  height={170}
                  className="h-8 w-auto"
                  priority
                />
              </Link>
            </div>
          </div>
        </div>
      </header>
    );
  }

  const getNavLinkClassName = (href: string) => {
    const baseClassName = 'nav-text transition-colors';
    const isActive = pathname === href;
    return isActive
      ? `${baseClassName} text-ink-primary`
      : `${baseClassName} text-copy-primary hover:text-ink-primary`;
  };

  const getMobileNavLinkClassName = (href: string) => {
    const baseClassName = 'block nav-text';
    const isActive = pathname === href;
    return isActive
      ? `${baseClassName} text-ink-primary`
      : `${baseClassName} text-copy-primary hover:text-ink-primary`;
  };

  return (
    <header className="w-full bg-surface-base border-b border-line-default shadow-[0_3px_10px_rgba(15,23,42,0.08)] sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo/ask-my-envoy-logo.png"
                alt="Ask My Envoy"
                width={375}
                height={170}
                className="h-8 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/trust-and-control" 
              className={getNavLinkClassName('/trust-and-control')}
            >
              Trust &amp; Control
            </Link>
            <Link 
              href="/connect" 
              className={getNavLinkClassName('/connect')}
            >
              Connect your agent
            </Link>
            <Link 
              href="/how-it-works" 
              className={getNavLinkClassName('/how-it-works')}
            >
              How it works
            </Link>
            <Link 
              href="/pricing" 
              className={getNavLinkClassName('/pricing')}
            >
              Pricing
            </Link>
            <Link 
              href="/getting-started" 
              className={getNavLinkClassName('/getting-started')}
            >
              Getting started
            </Link>
            <Link 
              href="/about" 
              className={getNavLinkClassName('/about')}
            >
              About
            </Link>
            <Link 
              href="/milestones" 
              className={getNavLinkClassName('/milestones')}
            >
              Milestones
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <LoginButton />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="text-copy-primary hover:text-ink-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-line-default">
            <div className="px-4 py-4 stack-tight">
              <Link 
                href="/trust-and-control" 
                className={getMobileNavLinkClassName('/trust-and-control')}
                onClick={closeMobileMenu}
              >
                Trust &amp; Control
              </Link>
              <Link 
                href="/connect" 
                className={getMobileNavLinkClassName('/connect')}
                onClick={closeMobileMenu}
              >
                Connect your agent
              </Link>
              <Link 
                href="/how-it-works" 
                className={getMobileNavLinkClassName('/how-it-works')}
                onClick={closeMobileMenu}
              >
                How it works
              </Link>
              <Link 
                href="/pricing" 
                className={getMobileNavLinkClassName('/pricing')}
                onClick={closeMobileMenu}
              >
                Pricing
              </Link>
              <Link 
                href="/getting-started" 
                className={getMobileNavLinkClassName('/getting-started')}
                onClick={closeMobileMenu}
              >
                Getting started
              </Link>
              <Link 
                href="/about" 
                className={getMobileNavLinkClassName('/about')}
                onClick={closeMobileMenu}
              >
                About
              </Link>
              <Link 
                href="/milestones" 
                className={getMobileNavLinkClassName('/milestones')}
                onClick={closeMobileMenu}
              >
                Milestones
              </Link>
              <div className="pt-3 border-t border-line-default">
                <LoginButton 
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
