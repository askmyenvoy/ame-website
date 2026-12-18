import Link from 'next/link';
import LoginButton from '../LoginButton';
import Container from '../Container';

export default function ClosingCta({ showFreeLine = false }: { showFreeLine?: boolean }) {
  return (
    <section className="section-y band-dark">
      <Container className="text-center">
        <h2 className="text-page text-white">Get your Envoy.</h2>
        <p className="mx-auto mt-4 max-w-xl text-body text-on-dark-muted">
          The trusted coordination layer between your agent and your network.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LoginButton className="w-full !h-[52px] !rounded-xl sm:w-auto">Get my Envoy</LoginButton>
          <Link href="/connect" className="btn-secondary-dark text-label w-full sm:w-auto">
            Connect your agent
          </Link>
        </div>
        {showFreeLine ? (
          <p className="mt-4 text-label text-on-dark-muted">
            Your first 5 completed bookings are free. No credit card required.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
