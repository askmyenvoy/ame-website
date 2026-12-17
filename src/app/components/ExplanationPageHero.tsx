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
    <section className="section-y band-dark">
      <Container className="flex items-center justify-between gap-4">
        <p className="text-label text-on-dark-muted">
          <Link href="/guides" className="hover:text-white">Guides</Link>
          {french ? ' / En français' : ''}
        </p>
        {alternateLanguageHref && alternateLanguageLabel ? (
          <Link href={alternateLanguageHref} replace className="text-label text-on-dark-muted hover:text-white">
            {alternateLanguageLabel}
          </Link>
        ) : null}
      </Container>
    </section>
  );
}
