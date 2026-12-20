import Link from 'next/link';
import Container from './Container';

type ExplanationPageHeroProps = {
  backLabel?: string;
  alternateLanguageHref?: string;
  alternateLanguageLabel?: string;
  french?: boolean;
};

export default function ExplanationPageHero({
  alternateLanguageHref,
  alternateLanguageLabel,
  french = false,
}: ExplanationPageHeroProps) {
  return (
    <section className="bg-white pt-8">
      <Container className="flex items-center justify-between gap-4">
        <p className="text-label text-copy-muted">
          <Link href="/articles" className="hover:text-ink-primary">Articles</Link>
          {french ? ' / En français' : ''}
        </p>
        {alternateLanguageHref && alternateLanguageLabel ? (
          <Link href={alternateLanguageHref} replace className="text-label text-copy-muted hover:text-ink-primary">
            {alternateLanguageLabel}
          </Link>
        ) : null}
      </Container>
    </section>
  );
}
