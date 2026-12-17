'use client';

import { Bot, ShieldCheck, Smartphone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function CalendarTile({ label }: { label: string }) {
  return (
    <div className="w-[148px] rounded-2xl bg-white px-3 py-3 text-ink-primary shadow-md sm:w-[168px]">
      <p className="text-center text-label font-semibold">{label}</p>
      <div className="mt-3 rounded-lg border border-accent-green bg-accent-green/20 px-2 py-2 text-center">
        <p className="text-label font-semibold text-ink-primary">Booked</p>
      </div>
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
                <p className="inline-flex items-center justify-center gap-2 text-label font-semibold text-white">
                  <Icon className="h-4 w-4 text-accent-lavender" aria-hidden="true" />
                  {chip.label}
                </p>
                {chip.sub ? <p className="mt-1 text-label text-on-dark-muted">{chip.sub}</p> : null}
                <span className="diagram-pulse absolute bottom-0 left-1/2 hidden h-2 w-2 -translate-x-1/2 rounded-full bg-accent-lavender shadow-md md:block" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <div className="relative w-full max-w-sm rounded-[28px] border border-accent-lavender/70 bg-gradient-to-br from-accent-lavender via-action-primary to-night-700 px-6 py-8 text-center shadow-lg">
          <p className="absolute -top-3 right-4 rounded-lg border border-emphasis-primary bg-night-800 px-2 py-1 text-label font-semibold text-on-dark-muted">
            ✓ Trusted
          </p>
          <p className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-full bg-emphasis-primary px-3 py-1 text-label font-bold text-ink-primary">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Your rules
          </p>
          <p className="mt-3 font-display text-label font-semibold text-white">Your Envoy</p>
          <p className="mt-1 font-mono text-label text-on-dark-muted">AI agent + MCP servers</p>
        </div>

        <div className="flex w-full items-start justify-center gap-6 sm:justify-between sm:px-6">
          <CalendarTile label="Your calendar" />
          <CalendarTile label="Their calendar" />
        </div>
        <p className="rounded-full border border-white/15 bg-night-800 px-4 py-1.5 text-label text-on-dark-muted">
          Neither calendar is shared.
        </p>
      </div>
      <figcaption className="mx-auto mt-6 max-w-2xl text-center text-label text-on-dark-muted">
        Agents talk to your Envoy. Your Envoy books under your rules. Neither calendar is shared.
      </figcaption>
    </figure>
  );
}
