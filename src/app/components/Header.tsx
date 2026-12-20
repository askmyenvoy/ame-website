'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Menu, ShieldCheck, Workflow, X } from 'lucide-react';
import LoginButton from './LoginButton';
import Container from './Container';

const productItems = [
  {
    href: '/how-it-works',
    title: 'How it works',
    line: 'A request comes in. If your Trust Center allows it, the meeting is booked.',
    icon: Workflow,
  },
  {
    href: '/trust-center',
    title: 'Trust Center',
    line: 'Manage who can reach you, what you share, and who you trust.',
    icon: ShieldCheck,
  },
] as const;

const productPaths = ['/how-it-works', '/trust-center', '/connect', '/envoy-card', '/networking-card'];

const moreItems = [
  {
    href: '/builders',
    title: 'Builders',
    line: 'Your platform brings people together. One Envoy books the meeting.',
  },
  {
    href: '/pricing',
    title: 'Pricing',
    line: 'Connect your calendar for free, or get your Envoy and pay per booking.',
  },
  {
    href: '/articles',
    title: 'Articles',
    line: 'Plain answers about AI agents and calendars.',
  },
] as const;

export default function Header() {
  const pathname = usePathname();
  const [productOpen, setProductOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelId = useId();
  const mobileId = useId();
  const productRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const productActive = productPaths.includes(pathname);
  const articlesActive = pathname === '/articles' || pathname.startsWith('/articles/');

  useEffect(() => {
    setMounted(true);
  }, []);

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
    `text-base font-medium px-1 py-2 transition-colors focus-ring ${
      active ? 'text-white underline decoration-accent-lavender decoration-2 underline-offset-8' : 'text-on-dark-muted hover:text-white'
    }`;

  const mobileMenu =
    mounted && mobileOpen
      ? createPortal(
          <div
            id={mobileId}
            ref={mobileRef}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-night-800 px-5 py-6 lg:hidden"
          >
            <p className="eyebrow text-on-dark-muted">Envoy</p>
            <div className="mt-3 space-y-2">
              {productItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-2xl px-2 py-3 focus-ring"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="block font-semibold text-white">{item.title}</span>
                  <span className="mt-1 block text-label text-on-dark-muted">{item.line}</span>
                </Link>
              ))}
            </div>
            <div className="mt-4 space-y-1 border-t border-white/10 pt-4">
              {moreItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-2xl px-2 py-3 focus-ring"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="block font-semibold text-white">{item.title}</span>
                  <span className="mt-1 block text-label text-on-dark-muted">{item.line}</span>
                </Link>
              ))}
              <LoginButton
                variant="text"
                className="!flex !h-auto !w-full !flex-col !items-start !justify-start !rounded-2xl !px-2 !py-3 !text-left"
                onClick={() => setMobileOpen(false)}
              >
                <span className="block font-semibold text-white">Sign in</span>
                <span className="mt-1 block text-label text-on-dark-muted">Open Ask My Envoy in the app.</span>
              </LoginButton>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night-800/95 text-white backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="shrink-0 focus-ring rounded-md" aria-label="Ask My Envoy">
          <Image
            src="/logo/ask-my-envoy-logo-white.svg"
            alt=""
            width={1000}
            height={179}
            className="h-6 w-auto sm:h-9"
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
                Envoy
                <ChevronDown className="h-5 w-5" aria-hidden="true" />
              </span>
            </button>
            {productOpen ? (
              <div
                id={panelId}
                className="absolute left-0 top-full z-50 w-[380px] rounded-[20px] border border-white/15 bg-night-800 p-4 shadow-lg"
              >
                <div className="grid gap-2">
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
              </div>
            ) : null}
          </div>
          <Link href="/builders" className={desktopLink(pathname === '/builders')}>
            Builders
          </Link>
          <Link href="/pricing" className={desktopLink(pathname === '/pricing')}>
            Pricing
          </Link>
          <Link href="/articles" className={desktopLink(articlesActive)}>
            Articles
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LoginButton size="default" className="!h-10 !rounded-xl !px-4 !text-label">
            Sign in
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
      {mobileMenu}
    </header>
  );
}
