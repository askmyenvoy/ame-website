import Link from 'next/link';
import { Blocks, Bot, ShieldCheck, User } from 'lucide-react';
import Container from '../Container';

const cards = [
  {
    href: '/connect',
    icon: Bot,
    title: 'Connect your agent',
    line: 'Give the connector to your agent and let it handle the meeting.',
    link: 'Connect your agent →',
  },
  {
    href: '/builders',
    icon: Blocks,
    title: 'For builders',
    line: 'Envoys for your agentic platform.',
    link: 'For builders →',
  },
  {
    href: '/pricing',
    icon: User,
    title: 'Get your Envoy',
    line: 'Use your Envoy directly, in the app.',
    link: 'See pricing →',
  },
] as const;

const trustCenterCard = {
  href: '/trust-center',
  icon: ShieldCheck,
  title: 'Trust Center',
  line: 'Manage who can reach you, what you share, and who you trust.',
  link: 'Trust Center →',
} as const;

export default function StartChoice({ currentPath }: { currentPath?: string }) {
  const visibleCards = cards.map((card) =>
    currentPath === '/connect' && card.href === '/connect' ? trustCenterCard : card,
  );

  return (
    <section className="section-y band-dark">
      <Container className="text-center">
        <h2 className="text-page text-white">Choose where to start.</h2>
        <p className="mx-auto mt-4 max-w-xl text-body text-on-dark-muted">
          The trusted coordination layer between your agent and your network.
        </p>
        <div className="mt-10 grid gap-6 text-left md:grid-cols-3">
          {visibleCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="block rounded-[20px] border border-accent-lavender/40 bg-night-card p-6 transition duration-200 ease-out hover:scale-[1.03] focus-ring md:p-8"
              >
                <Icon className="h-6 w-6 text-accent-lavender" aria-hidden="true" />
                <p className="mt-4 font-display text-card font-semibold text-white">{card.title}</p>
                <p className="mt-2 text-on-dark-muted">{card.line}</p>
                <p className="mt-5 font-semibold text-accent-lavender">{card.link}</p>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
