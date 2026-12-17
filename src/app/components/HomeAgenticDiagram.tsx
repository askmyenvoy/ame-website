import { LockClosedIcon } from '@heroicons/react/24/outline';

const chipClassName =
  'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-line-default bg-surface-base px-2.5 py-1.5 text-[13px] font-semibold leading-tight text-ink-primary shadow-[0_2px_8px_rgba(41,35,99,0.05)] lg:px-3 lg:text-sm';

function Arrow({ direction }: { direction: 'right' | 'left' | 'down' | 'up' }) {
  const horizontal = direction === 'left' || direction === 'right';
  const paths = {
    right: 'M1 6h30M25 1.5 31 6l-6 4.5',
    left: 'M35 6H5M11 1.5 5 6l6 4.5',
    down: 'M6 1v30M1.5 25 6 31l4.5-6',
    up: 'M6 35V5M1.5 11 6 5l4.5 6',
  };

  return (
    <svg
      viewBox={horizontal ? '0 0 36 12' : '0 0 12 36'}
      className={
        horizontal
          ? 'h-3 w-7 shrink-0 text-action-primary lg:w-8'
          : 'h-7 w-3 shrink-0 text-action-primary lg:h-8'
      }
      aria-hidden="true"
      fill="none"
    >
      <path
        d={paths[direction]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarTile() {
  return (
    <div
      aria-hidden="true"
      className="w-16 shrink-0 rounded-xl border border-line-default bg-surface-base shadow-[0_4px_14px_rgba(41,35,99,0.06)] lg:w-[88px]"
    >
      <div className="flex items-center justify-between rounded-t-[11px] border-b border-line-default bg-surface-soft px-2 py-1.5">
        <span className="h-2 w-0.5 rounded-full bg-action-primary" />
        <span className="h-2 w-0.5 rounded-full bg-action-primary" />
      </div>
      <div className="grid grid-cols-4 gap-1 px-2 py-2">
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index} className="h-1.5 rounded-[2px] bg-copy-primary/25" />
        ))}
      </div>
    </div>
  );
}

function LeftEntry({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 md:flex-row md:gap-1.5 lg:gap-2">
      <span className={chipClassName}>{label}</span>
      <span className="md:hidden">
        <Arrow direction="down" />
      </span>
      <span className="hidden md:inline-flex">
        <Arrow direction="right" />
      </span>
    </div>
  );
}

function EnvoyBlock() {
  return (
    <div className="w-full max-w-[240px] shrink-0 rounded-2xl bg-action-primary px-4 pb-4 pt-5 text-center text-copy-inverse shadow-[0_8px_24px_rgba(75,63,191,0.18)] md:w-[176px] md:max-w-none lg:w-[220px] lg:px-5 lg:pb-5 lg:pt-6">
      <p className="text-[20px] font-semibold leading-tight lg:text-[22px]">Your Envoy</p>
      <p className="mt-2 text-[12px] leading-snug text-white">
        Smart API: AI agent + MCP servers
      </p>
      <p className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-md bg-surface-base px-2.5 py-1 text-[12px] font-semibold leading-none text-action-primary">
        <LockClosedIcon className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2} />
        Your rules
      </p>
    </div>
  );
}

export default function HomeAgenticDiagram() {
  return (
    <figure
      role="img"
      aria-label="Two calendars sit at the left and right. In the middle, Your Envoy, a smart API made of an AI agent and MCP servers, with a Your rules gate. Your agent and you, in the app, reach it from the left. Their agent reaches it from the right via your public card. Arrows pass only through Your Envoy, never from calendar to calendar."
      className="mx-auto flex w-full min-w-0 max-w-[920px] flex-col items-center gap-4 md:flex-row md:flex-nowrap md:justify-center md:gap-1.5 lg:gap-4"
    >
      <CalendarTile />
      <div className="flex flex-col items-center gap-3 md:items-end">
        <LeftEntry label="Your agent" />
        <LeftEntry label="You, in the app" />
      </div>
      <EnvoyBlock />
      <div className="flex flex-col items-center gap-1.5 md:flex-row md:items-center md:gap-1.5 lg:gap-2">
        <div className="flex flex-col items-center gap-1">
          <span className="md:hidden">
            <Arrow direction="up" />
          </span>
          <span className="max-w-[9.5rem] text-center text-[12px] leading-tight text-copy-primary">
            via your public card
          </span>
          <span className="hidden md:inline-flex">
            <Arrow direction="left" />
          </span>
        </div>
        <span className={chipClassName}>Their agent</span>
      </div>
      <CalendarTile />
    </figure>
  );
}
