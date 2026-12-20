import Link from 'next/link';
import LoginButton from '../LoginButton';
import Container from '../Container';

export default function ArticleProductCard({
  french = false,
  secondaryHref = '/how-it-works',
  secondaryLabel = 'How it works',
}: {
  french?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="section-y">
      <Container>
      <div className="card-dark">
        <p className="font-display text-card text-white">
          {french ? 'La couche agentique entre les agendas.' : 'The agentic trust layer between calendars.'}
        </p>
        <p className="mt-2 text-on-dark-muted">
          {french
            ? 'Votre Envoy est une API intelligente entre les agendas. Les agents réservent à travers lui, selon vos règles.'
            : 'Your Envoy is the agentic trust layer between calendars. Agents book through it, under your rules.'}
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <LoginButton className="!h-10 !rounded-xl">Get my Envoy</LoginButton>
          <Link href={french ? '/' : secondaryHref} className="btn-secondary-dark text-label !h-10">
            {french ? 'Découvrir Ask My Envoy' : secondaryLabel}
          </Link>
        </div>
      </div>
      </Container>
    </section>
  );
}
