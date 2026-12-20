'use client';

import { useEffect, useId, useRef, useState } from 'react';

const sources = [
  {
    name: 'Your agent',
    button: 'Your agent',
    detail: 'Your agent asks your Envoy through Connect.',
    path: 'M 290 130 C 385 130 390 240 465 265',
  },
  {
    name: 'You',
    button: 'You, in the app',
    detail: 'You ask directly in the app.',
    path: 'M 290 290 C 365 290 395 290 465 290',
  },
  {
    name: 'Their agent',
    button: 'Their agent',
    detail: 'Their agent reaches you through your Envoy Card.',
    path: 'M 290 450 C 385 450 390 340 465 315',
  },
] as const;

const stages = [
  { title: 'Request received', detail: (source: (typeof sources)[number]) => source.detail },
  { title: 'Trust Center checks access', detail: () => 'Your permissions determine whether the request can proceed.' },
  { title: 'Envoy coordinates', detail: () => 'Availability is resolved without exposing calendar details.' },
  { title: 'Meeting booked', detail: () => 'Both calendars are updated under your rules.' },
] as const;

type EnvoyFlowProps = {
  className?: string;
};

export default function EnvoyFlow({ className = '' }: EnvoyFlowProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const incomingMotion = useRef<SVGAnimateMotionElement>(null);
  const outgoingMotionA = useRef<SVGAnimateMotionElement>(null);
  const outgoingMotionB = useRef<SVGAnimateMotionElement>(null);
  const [tick, setTick] = useState(8);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const source = Math.floor(tick / stages.length) % sources.length;
  const stage = tick % stages.length;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener('change', syncMotion);
    return () => media.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting || document.hidden),
      { threshold: 0.1 },
    );
    observer.observe(node);
    const onVisibility = () => {
      const visible = node.getBoundingClientRect().bottom > 0 && node.getBoundingClientRect().top < window.innerHeight;
      setPaused(document.hidden || !visible);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setTick((current) => current + 1);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || paused) return;
    if (stage === 0) incomingMotion.current?.beginElement();
    if (stage === 2) {
      outgoingMotionA.current?.beginElement();
      outgoingMotionB.current?.beginElement();
    }
  }, [paused, reducedMotion, source, stage]);

  const trusted = stage >= 1;
  const outbound = stage >= 2;
  const booked = stage === 3;
  const activeSource = sources[source];

  function chooseSource(index: number) {
    setTick(index * stages.length);
  }

  return (
    <div
      ref={rootRef}
      data-paused={paused ? 'true' : 'false'}
      className={`envoy-flow mx-auto w-full max-w-[1120px] ${className}`.trim()}
    >
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Choose where the request starts">
        {sources.map((item, index) => (
          <button
            key={item.button}
            type="button"
            aria-pressed={index === source}
            onClick={() => chooseSource(index)}
            className={`envoy-flow-control focus-ring focus-visible:ring-offset-night-800 ${
              index === source ? 'is-selected' : ''
            }`}
          >
            {item.button}
          </button>
        ))}
      </div>

      <div className="envoy-flow-stage mt-3">
      <svg
        viewBox="0 0 1200 585"
        role="img"
        aria-labelledby={`${uid}-title ${uid}-desc`}
      >
        <title id={`${uid}-title`}>A meeting request travels through your Envoy</title>
        <desc id={`${uid}-desc`}>
          Three possible request sources connect to your Envoy. Your Trust Center checks access before the booking is
          confirmed on both calendars, without exposing either calendar to agents.
        </desc>
        <defs>
          <radialGradient id={`${uid}-envoy-fill`}>
            <stop stopColor="#796df3" />
            <stop offset=".7" stopColor="#5a4bd7" />
            <stop offset="1" stopColor="#4c3cbd" />
          </radialGradient>
          <radialGradient id={`${uid}-halo`}>
            <stop stopColor="#c7b9ff" stopOpacity=".24" />
            <stop offset="1" stopColor="#9d87ff" stopOpacity="0" />
          </radialGradient>
          <filter id={`${uid}-glow`}>
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id={`${uid}-shadow`} x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="12" stdDeviation="18" floodColor="#0f0b45" floodOpacity=".32" />
          </filter>
          <pattern id={`${uid}-dots`} width="23" height="23" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".8" fill="#aba1eb" opacity=".17" />
          </pattern>
        </defs>

        <rect width="1200" height="585" fill={`url(#${uid}-dots)`} opacity=".85" />

        {sources.map((item, index) => (
          <path
            key={item.path}
            className={`envoy-flow-route ${index === source ? 'is-active' : ''}`}
            d={item.path}
          />
        ))}
        <path className={`envoy-flow-route is-outbound ${outbound ? 'is-active' : ''}`} d="M 735 268 C 805 268 796 155 901 155" />
        <path className={`envoy-flow-route is-outbound ${outbound ? 'is-active' : ''}`} d="M 735 315 C 805 315 798 422 901 422" />

        <circle r="5" fill="#ded1ff" className={`envoy-flow-particle ${!reducedMotion && stage === 0 ? 'is-on' : ''}`}>
          <animateMotion ref={incomingMotion} dur="1.35s" begin="indefinite" fill="freeze" path={activeSource.path} />
        </circle>
        <circle r="5" fill="#92f1b8" className={`envoy-flow-particle ${!reducedMotion && stage === 2 ? 'is-on' : ''}`}>
          <animateMotion
            ref={outgoingMotionA}
            dur="1.2s"
            begin="indefinite"
            fill="freeze"
            path="M 735 268 C 805 268 796 155 901 155"
          />
        </circle>
        <circle r="5" fill="#92f1b8" className={`envoy-flow-particle ${!reducedMotion && stage === 2 ? 'is-on' : ''}`}>
          <animateMotion
            ref={outgoingMotionB}
            dur="1.2s"
            begin="indefinite"
            fill="freeze"
            path="M 735 315 C 805 315 798 422 901 422"
          />
        </circle>

        <g className={`envoy-flow-source ${source === 0 ? 'is-selected' : ''}`}>
          <rect className="envoy-flow-card" x="35" y="83" width="255" height="94" rx="20" />
          <circle cx="73" cy="130" r="19" fill="#9b8cff25" />
          <path d="M 66 130 h14 M 73 123 v14" stroke="#cfc5ff" strokeWidth="2.4" strokeLinecap="round" />
          <text x="107" y="126" className="envoy-flow-label">
            Your agent
          </text>
          <text x="107" y="148" className="envoy-flow-sublabel">
            via Connect
          </text>
        </g>
        <g className={`envoy-flow-source ${source === 1 ? 'is-selected' : ''}`}>
          <rect className="envoy-flow-card" x="35" y="243" width="255" height="94" rx="20" />
          <circle cx="73" cy="290" r="19" fill="#9b8cff25" />
          <rect x="66" y="279" width="14" height="22" rx="3" stroke="#cfc5ff" strokeWidth="2" fill="none" />
          <circle cx="73" cy="296" r="1.3" fill="#cfc5ff" />
          <text x="107" y="287" className="envoy-flow-label">
            You
          </text>
          <text x="107" y="309" className="envoy-flow-sublabel">
            in the app
          </text>
        </g>
        <g className={`envoy-flow-source ${source === 2 ? 'is-selected' : ''}`}>
          <rect className="envoy-flow-card" x="35" y="403" width="255" height="94" rx="20" />
          <circle cx="73" cy="450" r="19" fill="#9b8cff25" />
          <path
            d="M 65 457 L 81 441 M 70 441 H 81 V 452"
            fill="none"
            stroke="#cfc5ff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="107" y="446" className="envoy-flow-label">
            Their agent
          </text>
          <text x="107" y="468" className="envoy-flow-sublabel">
            via Envoy Card
          </text>
        </g>

        <circle cx="595" cy="291" r="173" fill={`url(#${uid}-halo)`} />
        <circle cx="595" cy="291" r="155" className="envoy-flow-orbit" />
        <circle
          cx="595"
          cy="291"
          r="148"
          className={`envoy-flow-halo ${trusted ? 'is-on' : ''}`}
          stroke="#f1d178"
          strokeWidth="6"
          fill="none"
          filter={`url(#${uid}-glow)`}
        />
        <rect
          x="460"
          y="190"
          width="275"
          height="203"
          rx="47"
          fill={`url(#${uid}-envoy-fill)`}
          stroke="#c0aeff88"
          strokeWidth="1.5"
          filter={`url(#${uid}-shadow)`}
        />
        <circle cx="595" cy="258" r="29" fill="#c4b7ff24" stroke="#c5baff75" />
        <path d="M 579 263 Q 595 238 611 263 Q 595 276 579 263Z" fill="none" stroke="#e6e0ff" strokeWidth="3" />
        <circle cx="595" cy="258" r="5" fill="#e6e0ff" />
        <text x="595" y="326" textAnchor="middle" className="envoy-flow-center-label">
          Your Envoy
        </text>
        <text x="595" y="351" textAnchor="middle" className="envoy-flow-center-sub">
          Coordinates under your rules
        </text>

        <g className={`envoy-flow-fade ${trusted ? 'is-on' : ''}`}>
          <rect x="508" y="149" width="174" height="36" rx="18" fill="#f1cb6e" />
          <path d="M 529 160 l8 3 v7 q-4 6 -8 8 q-6 -3 -8 -8 v-7Z" fill="none" stroke="#6c4c1a" strokeWidth="1.5" />
          <text x="546" y="173" fontWeight="780" fontSize="15" fill="#503d20">
            Trust Center
          </text>
        </g>
        <g className={`envoy-flow-fade ${trusted ? 'is-on' : ''}`}>
          <rect x="512" y="404" width="166" height="34" rx="17" fill="#183c44" stroke="#6bdfb7" />
          <text x="595" y="426" textAnchor="middle" fill="#a7f3cd" fontSize="15" fontWeight="700">
            ✓ Access permitted
          </text>
        </g>

        <g className={`envoy-flow-calendar ${booked ? 'is-done' : ''}`} filter={`url(#${uid}-shadow)`}>
          <rect x="901" y="85" width="260" height="164" rx="21" fill="#fbfaff" />
          <text x="927" y="117" className="envoy-flow-calendar-title">
            Your calendar
          </text>
          <path d="M 927 130 H 1134" stroke="#e4def7" strokeWidth="1.5" />
          <g className="envoy-flow-ghost">
            <rect x="928" y="144" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="990" y="144" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="1052" y="144" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="928" y="181" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="990" y="181" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="1052" y="181" width="53" height="28" rx="7" fill="#eeeafd" />
          </g>
          <g className="envoy-flow-confirmed">
            <rect x="925" y="148" width="210" height="67" rx="12" fill="#d9f9e7" stroke="#8adab0" />
            <text x="1030" y="176" textAnchor="middle" className="envoy-flow-calendar-booked">
              ✓ Meeting booked
            </text>
            <text x="1030" y="196" textAnchor="middle" className="envoy-flow-calendar-text">
              Added to your calendar
            </text>
          </g>
        </g>
        <g className={`envoy-flow-calendar ${booked ? 'is-done' : ''}`} filter={`url(#${uid}-shadow)`}>
          <rect x="901" y="352" width="260" height="164" rx="21" fill="#fbfaff" />
          <text x="927" y="383" className="envoy-flow-calendar-title">
            Their calendar
          </text>
          <path d="M 927 395 H 1134" stroke="#e4def7" strokeWidth="1.5" />
          <g className="envoy-flow-ghost">
            <rect x="928" y="408" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="990" y="408" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="1052" y="408" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="928" y="445" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="990" y="445" width="53" height="28" rx="7" fill="#eeeafd" />
            <rect x="1052" y="445" width="53" height="28" rx="7" fill="#eeeafd" />
          </g>
          <g className="envoy-flow-confirmed">
            <rect x="925" y="416" width="210" height="67" rx="12" fill="#d9f9e7" stroke="#8adab0" />
            <text x="1030" y="445" textAnchor="middle" className="envoy-flow-calendar-booked">
              ✓ Meeting booked
            </text>
            <text x="1030" y="466" textAnchor="middle" className="envoy-flow-calendar-text">
              Invitation received
            </text>
          </g>
        </g>

        <g className={`envoy-flow-fade ${booked ? 'is-on' : ''}`}>
          <rect x="922" y="282" width="208" height="37" rx="18" fill="#19423d" stroke="#79dfac" />
          <text x="1026" y="306" textAnchor="middle" fontSize="16" fill="#acffcd" fontWeight="730">
            ✓ Both calendars updated
          </text>
        </g>
        <g className={`envoy-flow-fade ${outbound ? 'is-on' : ''}`}>
          <text x="595" y="527" textAnchor="middle" fill="#cfc8ff" fontSize="16">
            No calendar details exposed to the requesting agent
          </text>
        </g>
      </svg>
      </div>

      <div className="envoy-flow-progress" role="presentation">
        {stages.map((item, index) => (
          <span
            key={item.title}
            className={`envoy-flow-bar ${index < stage ? 'is-done' : index === stage ? 'is-active' : ''}`}
          />
        ))}
      </div>
      <p className="envoy-flow-status" aria-live="polite">
        <strong>{stages[stage].title}</strong>
        <span>{stages[stage].detail(activeSource)}</span>
      </p>
    </div>
  );
}
