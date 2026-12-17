export default function LivePill({ light = false }: { light?: boolean }) {
  return (
    <span
      className={
        light
          ? 'inline-flex items-center gap-1.5 rounded-full border border-accent-green px-2.5 py-1 text-xs font-semibold text-ink-primary'
          : 'inline-flex items-center gap-1.5 rounded-full border border-accent-green bg-accent-green/10 px-2.5 py-1 text-xs font-semibold text-white'
      }
    >
      <span className="live-dot h-1.5 w-1.5 rounded-full bg-accent-green" aria-hidden="true" />
      Live
    </span>
  );
}
