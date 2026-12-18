import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Container from '../Container';

export default function NextCard({
  href,
  title,
  line,
}: {
  href: string;
  title: string;
  line: string;
}) {
  return (
    <section className="section-y band-night border-t border-white/10">
      <Container>
        <Link href={href} className="group flex items-center justify-between gap-6 rounded-[20px] focus-ring">
          <span>
            <span className="text-label font-semibold text-on-dark-muted">Keep reading</span>
            <span className="mt-2 block font-display text-card font-semibold text-white">{title}</span>
            <span className="mt-2 block text-on-dark-muted">{line}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 text-accent-lavender transition group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
