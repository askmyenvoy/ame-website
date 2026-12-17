import type { Metadata } from 'next';
import Link from 'next/link';
import Container from './components/Container';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="band-dark relative min-h-[70vh]">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center text-center">
        <p className="font-mono text-page text-accent-lavender text-page">404</p>
        <h1 className="text-page mt-4 text-white">This page isn&apos;t here.</h1>
        <p className="mt-4 text-on-dark-muted">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary text-label">Back to home</Link>
          <Link href="/guides" className="btn-secondary-dark text-label">Browse guides</Link>
        </div>
      </Container>
    </div>
  );
}
