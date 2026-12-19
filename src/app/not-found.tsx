import type { Metadata } from 'next';
import Link from 'next/link';
import Container from './components/Container';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="relative min-h-[70vh] bg-white">
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center text-center">
        <p className="font-mono text-section text-action-primary">404</p>
        <h1 className="page-title mt-4 text-ink-primary">This page isn&apos;t here.</h1>
        <p className="mt-4 text-copy-primary">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary text-label">Back to home</Link>
          <Link href="/articles" className="btn-secondary-light text-label">Browse articles</Link>
        </div>
      </Container>
    </div>
  );
}
