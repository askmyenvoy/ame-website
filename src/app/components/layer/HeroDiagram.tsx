'use client';

import { Bot, ShieldCheck, Smartphone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function CalendarTile({ label }: { label: string }) {
  return (
    <div className="w-[132px] rounded-2xl bg-white px-3 py-3 text-ink-primary shadow-[0_8px_24px_rgba(15,12,46,0.25)] sm:w-[150px]">
      <p className="text-center text-[13px] font-semibold">{label}</p>
      <div className="mt-2 grid grid-cols-3 gap-1">
        {Array.from({ length: 9 }, (_, index) => (
          <span
            key={index}
            className={`h-4 rounded ${index === 4 ? 'diagram-booked border border-live-700 bg-live-400/25' : 'bg-[#E4E2EF]'}`}
          />
        ))}
      </div>
      <p className="diagram-booked mt-2 text-center text-[11px] font-semibold text-live-700">Booked</p>
    </div>
  );
}

export default function HeroDiagram() {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting || document.hidden),
      { threshold: 0.15 },
    );
    observer.observe(node);
    const onVisibility = () => setPaused(document.hidden || !node.getBoundingClientRect().height);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <figure
      ref={ref}
      role="img"
      data-paused={paused ? 'true' : 'false'}
      aria-label="Diagram: your agent, you in the app, and someone else's agent each send a request to your Envoy. Your Envoy checks who is asking against your rules, then books the meeting in both calendars. The calendars are never connected to each other or to the agents."
      className="diagram-root relative mx-auto w-full max-w-[1120px]"
    >
      <div className="flex flex-col items-center gap-6 md:gap-8">
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { label: 'Your agent', sub: 'via Connect', icon: Bot },
            { label: 'You, in the app', sub: '', icon: Smartphone },
            { label: 'Their agent', sub: 'via your Envoy card', icon: Bot },
          ].map((chip) => {
            const Icon = chip.icon;
            return (
              <div key={chip.label} className="relative rounded-2xl border border-white/20 bg-night-800/80 px-3 py-3 text-center">
                <p className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white">
                  <Icon className="h-4 w-4 text-glow" aria-hidden="true" />
                  {chip.label}
                </p>
                {chip.sub ? <p className="mt-1 text-[11px] text-on-dark-faint">{chip.sub}</p> : null}
                <span className="diagram-pulse absolute bottom-0 left-1/2 hidden h-2 w-2 -translate-x-1/2 rounded-full bg-glow shadow-[0_0_12px_#7B70F0] md:block" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <div className="relative w-full max-w-sm rounded-[28px] border border-glow/70 bg-gradient-to-br from-[#6A5FE0] via-action-primary to-night-700 px-6 py-8 text-center shadow-[0_0_0_1px_rgba(123,112,240,0.45),0_12px_48px_rgba(75,63,191,0.55)]">
          <p className="diagram-trusted absolute -top-3 right-4 rounded-lg border border-gold-500 bg-night-950 px-2 py-1 text-xs font-semibold text-gold-300">
            ✓ Trusted
          </p>
          <p className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-night-950">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Your rules
          </p>
          <p className="mt-3 font-display text-[22px] font-semibold text-white">Your Envoy</p>
          <p className="mt-1 font-mono text-xs text-on-dark-muted">AI agent + MCP servers</p>
        </div>

        <div className="flex w-full items-start justify-center gap-6 sm:justify-between sm:px-6">
          <CalendarTile label="Your calendar" />
          <CalendarTile label="Their calendar" />
        </div>
        <p className="diagram-caption rounded-full border border-white/15 bg-night-950 px-4 py-1.5 text-sm text-on-dark-muted">
          Neither calendar is shared.
        </p>
      </div>
      <figcaption className="mx-auto mt-6 max-w-2xl text-center text-sm text-on-dark-faint">
        Agents talk to your Envoy. Your Envoy books under your rules. Neither calendar is shared.
      </figcaption>
    </figure>
  );
}
