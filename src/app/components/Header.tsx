'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Bot, ChevronDown, Menu, QrCode, ShieldCheck, Workflow, X } from 'lucide-react';
import LoginButton from './LoginButton';
import Container from './Container';

const productItems = [
  {
    href: '/how-it-works',
    title: 'How it works',
    line: 'One Envoy, three ways in.',
    icon: Workflow,
  },
  {
    href: '/connect',
    title: 'Your agent · Connect',
    line: 'Connect your agent in a few minutes.',
    icon: Bot,
  },
  {
    href: '/envoy-card',
    title: 'Your Envoy card',
    line: "Let other people's agents book you.",
    icon: QrCode,
  },
  {
    href: '/trust-and-control',
    title: 'Trust & Control',
    line: 'Your rules decide who gets through.',
    icon: ShieldCheck,
  },
] as const;

const productPaths = productItems.map((item) => item.href);

function isActivePath(pathname: string, href: string) {
  return pathname === href;
}

export default function Header() {
  const pathname = usePathname();
  const [productOpen, setProductOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelId = useId();
  const mobileId = useId();
  const productRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const productActive = productPaths.includes(pathname as (typeof productPaths)[number]);
  const guidesActive =
    pathname === '/guides' ||
    pathname.startsWith('/fr/') ||
    [
      '/ai-agents-calendar-access',
      '/can-chatgpt-schedule-meetings',
      '/chatgpt-google-calendar-safety',
      '/google-calendar-mcp-for-scheduling',
      '/can-claude-send-calendar-invites',
      '/agent-to-agent-meeting-scheduling',
      '/how-can-an-ai-agent-book-a-meeting-with-you',
      '/meeting-coordination',
      '/cost-of-meeting-coordination',
      '/booking-links-and-meeting-coordination',
    ].includes(pathname);

  useEffect(() => {
    setProductOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const root = mobileRef.current;
    const focusable = root?.querySelectorAll<HTMLElement>('a, button');
    focusable?.[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!productOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProductOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      if (!productRef.current?.contains(event.target as Node)) setProductOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [productOpen]);

  const desktopLink = (active: boolean) =>
    `text-lg font-medium px-1 py-2 transition-colors focus-ring ${
      active ? 'text-white underline decoration-accent-lavender decoration-2 underline-offset-8' : 'text-on-dark-muted hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night-800/95 text-white backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="shrink-0 focus-ring rounded-md" aria-label="Ask My Envoy">
          <Image
            src="/logo/ask-my-envoy-logo-white.svg"
            alt=""
            width={1000}
            height={179}
            className="h-8 w-auto sm:h-9"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <div
            ref={productRef}
            className="relative"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
          >
            <button
              type="button"
              className={desktopLink(productActive)}
              aria-expanded={productOpen}
              aria-controls={panelId}
              onClick={() => setProductOpen((open) => !open)}
            >
              <span className="inline-flex items-center gap-1">
                Product
                <ChevronDown className="h-5 w-5" aria-hidden="true" />
              </span>
            </button>
            {productOpen ? (
              <div
                id={panelId}
                className="absolute left-0 top-full z-50 w-[560px] rounded-[20px] border border-white/15 bg-night-800 p-4 shadow-lg"
              >
                <div className="grid grid-cols-2 gap-2">
                  {productItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-2xl p-3 hover:bg-white/5 focus-ring"
                      >
                        <span className="flex items-start gap-3">
                          <Icon className="mt-0.5 h-5 w-5 text-accent-lavender" aria-hidden="true" />
                          <span>
                            <span className="block text-label font-semibold text-white">{item.title}</span>
                            <span className="mt-1 block text-label text-on-dark-muted">{item.line}</span>
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-3 flex items-center justify-between gap-4 border-t border-white/10 px-2 pt-3">
                  <Link href="/getting-started" className="text-label font-semibold text-accent-lavender hover:underline focus-ring">
                    Get started →
                  </Link>
                  <p className="text-right text-label text-on-dark-muted">
                    Your agent doesn&apos;t need everyone&apos;s calendar. It needs your Envoy.
                  </p>
                </div>
              </div>
            ) : null}
          </div>
          <Link href="/developer" className={desktopLink(pathname === '/developer')}>
            Developers
          </Link>
          <Link href="/guides" className={desktopLink(guidesActive)}>
            Learn
          </Link>
          <Link href="/pricing" className={desktopLink(pathname === '/pricing')}>
            Pricing
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LoginButton variant="text" className="hidden !h-10 !px-3 !text-on-dark-muted hover:!text-white lg:inline-flex">
            Sign in
          </LoginButton>
          <LoginButton size="default" className="!h-10 !rounded-xl !px-4 !text-label">
            Get my Envoy
          </LoginButton>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white focus-ring lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={mobileId}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {mobileOpen ? (
        <div
          id={mobileId}
          ref={mobileRef}
          className="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-night-800 px-5 py-6 lg:hidden"
        >
          <p className="eyebrow text-on-dark-muted">Product</p>
          <div className="mt-3 space-y-2">
            {productItems.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-2xl px-2 py-3 focus-ring" onClick={() => setMobileOpen(false)}>
                <span className="block font-semibold text-white">{item.title}</span>
                <span className="mt-1 block text-label text-on-dark-muted">{item.line}</span>
              </Link>
            ))}
          </div>
          <div className="mt-4 space-y-1 border-t border-white/10 pt-4">
            <Link href="/developer" className="block py-3 text-body text-white focus-ring" onClick={() => setMobileOpen(false)}>Developers</Link>
            <Link href="/guides" className="block py-3 text-body text-white focus-ring" onClick={() => setMobileOpen(false)}>Learn</Link>
            <Link href="/pricing" className="block py-3 text-body text-white focus-ring" onClick={() => setMobileOpen(false)}>Pricing</Link>
            <LoginButton variant="text" className="!px-0 !py-3 !text-body !text-on-dark-muted" onClick={() => setMobileOpen(false)}>
              Sign in
            </LoginButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
