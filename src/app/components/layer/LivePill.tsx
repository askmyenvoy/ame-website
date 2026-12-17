export default function LivePill({ light = false }: { light?: boolean }) {
  return (
    <span
      className={
        light
          ? 'inline-flex items-center gap-1.5 rounded-full border border-live-700 px-2.5 py-1 text-xs font-semibold text-live-700'
          : 'inline-flex items-center gap-1.5 rounded-full border border-live-400 bg-live-400/10 px-2.5 py-1 text-xs font-semibold text-white'
      }
    >
      <span className={`live-dot h-1.5 w-1.5 rounded-full ${light ? 'bg-live-700' : 'bg-live-400'}`} aria-hidden="true" />
      Live
    </span>
  );
}
