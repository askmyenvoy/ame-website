import Link from 'next/link';
import LoginButton from '../LoginButton';

export default function ClosingCta({ showFreeLine = false }: { showFreeLine?: boolean }) {
  return (
    <section className="band-dark">
      <div className="shell py-20 text-center md:py-28">
        <h2 className="display-l text-white">Get your Envoy.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-on-dark-muted">
          The trusted coordination layer between your agent and your network.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LoginButton className="w-full !h-[52px] !rounded-xl sm:w-auto">Get my Envoy</LoginButton>
          <Link href="/connect" className="btn-secondary-dark w-full sm:w-auto">
            Connect your agent
          </Link>
        </div>
        {showFreeLine ? (
          <p className="mt-4 text-sm text-on-dark-faint">
            Your first 5 completed bookings are free. No credit card required.
          </p>
        ) : null}
      </div>
    </section>
  );
}
