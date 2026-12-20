'use client';

import { useEffect, useId, useRef, useState, type RefObject } from 'react';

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

type Box = { x: number; y: number; w: number; h: number; rx: number };

type SourceLayout = {
  card: Box;
  iconCx: number;
  iconCy: number;
  labelX: number;
  labelY: number;
  subY: number;
};

type CalendarLayout = {
  card: Box;
  titleX: number;
  titleY: number;
  lineX1: number;
  lineX2: number;
  lineY: number;
  ghosts: Array<{ x: number; y: number }>;
  confirmed: Box;
  bookedX: number;
  bookedY: number;
  noteY: number;
};

type FlowLayout = {
  id: 'horizontal' | 'vertical';
  viewBox: string;
  width: number;
  height: number;
  sourcePaths: [string, string, string];
  outboundPaths: [string, string];
  sources: [SourceLayout, SourceLayout, SourceLayout];
  envoy: {
    cx: number;
    cy: number;
    haloR: number;
    orbitR: number;
    ringR: number;
    card: Box;
    eyeY: number;
    titleY: number;
    subY: number;
  };
  trust: { x: number; y: number; shieldX: number; textX: number; textY: number };
  access: { x: number; y: number; textX: number; textY: number };
  calendars: [CalendarLayout, CalendarLayout];
  booked: { x: number; y: number; textX: number; textY: number };
  note: { x: number; y: number };
};

const horizontalLayout: FlowLayout = {
  id: 'horizontal',
  viewBox: '0 0 1200 585',
  width: 1200,
  height: 585,
  sourcePaths: [
    'M 290 130 C 385 130 390 240 465 265',
    'M 290 290 C 365 290 395 290 465 290',
    'M 290 450 C 385 450 390 340 465 315',
  ],
  outboundPaths: ['M 735 268 C 805 268 796 155 901 155', 'M 735 315 C 805 315 798 422 901 422'],
  sources: [
    { card: { x: 35, y: 83, w: 255, h: 94, rx: 20 }, iconCx: 73, iconCy: 130, labelX: 107, labelY: 126, subY: 148 },
    { card: { x: 35, y: 243, w: 255, h: 94, rx: 20 }, iconCx: 73, iconCy: 290, labelX: 107, labelY: 287, subY: 309 },
    { card: { x: 35, y: 403, w: 255, h: 94, rx: 20 }, iconCx: 73, iconCy: 450, labelX: 107, labelY: 446, subY: 468 },
  ],
  envoy: {
    cx: 595,
    cy: 291,
    haloR: 173,
    orbitR: 155,
    ringR: 148,
    card: { x: 460, y: 190, w: 275, h: 203, rx: 47 },
    eyeY: 258,
    titleY: 326,
    subY: 351,
  },
  trust: { x: 508, y: 149, shieldX: 529, textX: 546, textY: 173 },
  access: { x: 512, y: 404, textX: 595, textY: 426 },
  calendars: [
    {
      card: { x: 901, y: 85, w: 260, h: 164, rx: 21 },
      titleX: 927,
      titleY: 117,
      lineX1: 927,
      lineX2: 1134,
      lineY: 130,
      ghosts: [
        { x: 928, y: 144 },
        { x: 990, y: 144 },
        { x: 1052, y: 144 },
        { x: 928, y: 181 },
        { x: 990, y: 181 },
        { x: 1052, y: 181 },
      ],
      confirmed: { x: 925, y: 148, w: 210, h: 67, rx: 12 },
      bookedX: 1030,
      bookedY: 176,
      noteY: 196,
    },
    {
      card: { x: 901, y: 352, w: 260, h: 164, rx: 21 },
      titleX: 927,
      titleY: 383,
      lineX1: 927,
      lineX2: 1134,
      lineY: 395,
      ghosts: [
        { x: 928, y: 408 },
        { x: 990, y: 408 },
        { x: 1052, y: 408 },
        { x: 928, y: 445 },
        { x: 990, y: 445 },
        { x: 1052, y: 445 },
      ],
      confirmed: { x: 925, y: 416, w: 210, h: 67, rx: 12 },
      bookedX: 1030,
      bookedY: 445,
      noteY: 466,
    },
  ],
  booked: { x: 922, y: 282, textX: 1026, textY: 306 },
  note: { x: 595, y: 527 },
};

const verticalLayout: FlowLayout = {
  id: 'vertical',
  viewBox: '0 0 560 948',
  width: 560,
  height: 948,
  sourcePaths: [
    'M 280 110 C 280 126 448 118 448 142 V 400 C 448 422 280 416 280 434',
    'M 280 224 C 280 240 448 232 448 256 V 400 C 448 422 280 416 280 434',
    'M 280 338 C 280 354 448 346 448 370 V 400 C 448 422 280 416 280 434',
  ],
  outboundPaths: [
    'M 280 683 V 710 C 280 732 142 724 142 744',
    'M 280 683 V 710 C 280 732 418 724 418 744',
  ],
  sources: [
    { card: { x: 152.5, y: 16, w: 255, h: 94, rx: 20 }, iconCx: 190.5, iconCy: 63, labelX: 224.5, labelY: 59, subY: 81 },
    { card: { x: 152.5, y: 130, w: 255, h: 94, rx: 20 }, iconCx: 190.5, iconCy: 177, labelX: 224.5, labelY: 173, subY: 195 },
    { card: { x: 152.5, y: 244, w: 255, h: 94, rx: 20 }, iconCx: 190.5, iconCy: 291, labelX: 224.5, labelY: 287, subY: 309 },
  ],
  envoy: {
    cx: 280,
    cy: 535.5,
    haloR: 173,
    orbitR: 155,
    ringR: 148,
    card: { x: 142.5, y: 434, w: 275, h: 203, rx: 47 },
    eyeY: 502,
    titleY: 570,
    subY: 595,
  },
  trust: { x: 193, y: 386, shieldX: 214, textX: 231, textY: 410 },
  access: { x: 197, y: 649, textX: 280, textY: 671 },
  calendars: [
    {
      card: { x: 12, y: 744, w: 260, h: 164, rx: 21 },
      titleX: 38,
      titleY: 776,
      lineX1: 38,
      lineX2: 245,
      lineY: 789,
      ghosts: [
        { x: 39, y: 803 },
        { x: 101, y: 803 },
        { x: 163, y: 803 },
        { x: 39, y: 840 },
        { x: 101, y: 840 },
        { x: 163, y: 840 },
      ],
      confirmed: { x: 36, y: 807, w: 210, h: 67, rx: 12 },
      bookedX: 141,
      bookedY: 835,
      noteY: 855,
    },
    {
      card: { x: 288, y: 744, w: 260, h: 164, rx: 21 },
      titleX: 314,
      titleY: 776,
      lineX1: 314,
      lineX2: 521,
      lineY: 789,
      ghosts: [
        { x: 315, y: 803 },
        { x: 377, y: 803 },
        { x: 439, y: 803 },
        { x: 315, y: 840 },
        { x: 377, y: 840 },
        { x: 439, y: 840 },
      ],
      confirmed: { x: 312, y: 807, w: 210, h: 67, rx: 12 },
      bookedX: 417,
      bookedY: 835,
      noteY: 855,
    },
  ],
  booked: { x: 176, y: 694, textX: 280, textY: 718 },
  note: { x: 280, y: 930 },
};

type MotionRef = RefObject<SVGAnimateMotionElement | null>;

type DiagramProps = {
  layout: FlowLayout;
  uid: string;
  source: number;
  stage: number;
  trusted: boolean;
  outbound: boolean;
  booked: boolean;
  reducedMotion: boolean;
  incomingMotion: MotionRef;
  outgoingMotionA: MotionRef;
  outgoingMotionB: MotionRef;
};

function EnvoyFlowDiagram({
  layout,
  uid,
  source,
  stage,
  trusted,
  outbound,
  booked,
  reducedMotion,
  incomingMotion,
  outgoingMotionA,
  outgoingMotionB,
}: DiagramProps) {
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  const activePath = layout.sourcePaths[source];

  return (
    <svg viewBox={layout.viewBox} role="img" aria-labelledby={`${titleId} ${descId}`}>
      <title id={titleId}>A meeting request travels through your Envoy</title>
      <desc id={descId}>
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

      <rect width={layout.width} height={layout.height} fill={`url(#${uid}-dots)`} opacity=".85" />

      {layout.sourcePaths.map((path, index) => (
        <path key={path} className={`envoy-flow-route ${index === source ? 'is-active' : ''}`} d={path} />
      ))}
      <path className={`envoy-flow-route is-outbound ${outbound ? 'is-active' : ''}`} d={layout.outboundPaths[0]} />
      <path className={`envoy-flow-route is-outbound ${outbound ? 'is-active' : ''}`} d={layout.outboundPaths[1]} />

      <circle r="5" fill="#ded1ff" className={`envoy-flow-particle ${!reducedMotion && stage === 0 ? 'is-on' : ''}`}>
        <animateMotion ref={incomingMotion} dur="1.35s" begin="indefinite" fill="freeze" path={activePath} />
      </circle>
      <circle r="5" fill="#92f1b8" className={`envoy-flow-particle ${!reducedMotion && stage === 2 ? 'is-on' : ''}`}>
        <animateMotion
          ref={outgoingMotionA}
          dur="1.2s"
          begin="indefinite"
          fill="freeze"
          path={layout.outboundPaths[0]}
        />
      </circle>
      <circle r="5" fill="#92f1b8" className={`envoy-flow-particle ${!reducedMotion && stage === 2 ? 'is-on' : ''}`}>
        <animateMotion
          ref={outgoingMotionB}
          dur="1.2s"
          begin="indefinite"
          fill="freeze"
          path={layout.outboundPaths[1]}
        />
      </circle>

      {layout.sources.map((item, index) => (
        <g key={sources[index].name} className={`envoy-flow-source ${source === index ? 'is-selected' : ''}`}>
          <rect
            className="envoy-flow-card"
            x={item.card.x}
            y={item.card.y}
            width={item.card.w}
            height={item.card.h}
            rx={item.card.rx}
          />
          <circle cx={item.iconCx} cy={item.iconCy} r="19" fill="#9b8cff25" />
          {index === 0 ? (
            <path
              d={`M ${item.iconCx - 7} ${item.iconCy} h14 M ${item.iconCx} ${item.iconCy - 7} v14`}
              stroke="#cfc5ff"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          ) : null}
          {index === 1 ? (
            <>
              <rect
                x={item.iconCx - 7}
                y={item.iconCy - 11}
                width="14"
                height="22"
                rx="3"
                stroke="#cfc5ff"
                strokeWidth="2"
                fill="none"
              />
              <circle cx={item.iconCx} cy={item.iconCy + 6} r="1.3" fill="#cfc5ff" />
            </>
          ) : null}
          {index === 2 ? (
            <path
              d={`M ${item.iconCx - 8} ${item.iconCy + 7} L ${item.iconCx + 8} ${item.iconCy - 9} M ${item.iconCx - 3} ${item.iconCy - 9} H ${item.iconCx + 8} V ${item.iconCy + 2}`}
              fill="none"
              stroke="#cfc5ff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          <text x={item.labelX} y={item.labelY} className="envoy-flow-label">
            {sources[index].name}
          </text>
          <text x={item.labelX} y={item.subY} className="envoy-flow-sublabel">
            {index === 0 ? 'via Connect' : index === 1 ? 'in the app' : 'via Envoy Card'}
          </text>
        </g>
      ))}

      <circle cx={layout.envoy.cx} cy={layout.envoy.cy} r={layout.envoy.haloR} fill={`url(#${uid}-halo)`} />
      <circle
        cx={layout.envoy.cx}
        cy={layout.envoy.cy}
        r={layout.envoy.orbitR}
        className="envoy-flow-orbit"
        style={{ transformOrigin: `${layout.envoy.cx}px ${layout.envoy.cy}px` }}
      />
      <circle
        cx={layout.envoy.cx}
        cy={layout.envoy.cy}
        r={layout.envoy.ringR}
        className={`envoy-flow-halo ${trusted ? 'is-on' : ''}`}
        stroke="#f1d178"
        strokeWidth="6"
        fill="none"
        filter={`url(#${uid}-glow)`}
      />
      <rect
        x={layout.envoy.card.x}
        y={layout.envoy.card.y}
        width={layout.envoy.card.w}
        height={layout.envoy.card.h}
        rx={layout.envoy.card.rx}
        fill={`url(#${uid}-envoy-fill)`}
        stroke="#c0aeff88"
        strokeWidth="1.5"
        filter={`url(#${uid}-shadow)`}
      />
      <circle cx={layout.envoy.cx} cy={layout.envoy.eyeY} r="29" fill="#c4b7ff24" stroke="#c5baff75" />
      <path
        d={`M ${layout.envoy.cx - 16} ${layout.envoy.eyeY + 5} Q ${layout.envoy.cx} ${layout.envoy.eyeY - 20} ${layout.envoy.cx + 16} ${layout.envoy.eyeY + 5} Q ${layout.envoy.cx} ${layout.envoy.eyeY + 18} ${layout.envoy.cx - 16} ${layout.envoy.eyeY + 5}Z`}
        fill="none"
        stroke="#e6e0ff"
        strokeWidth="3"
      />
      <circle cx={layout.envoy.cx} cy={layout.envoy.eyeY} r="5" fill="#e6e0ff" />
      <text x={layout.envoy.cx} y={layout.envoy.titleY} textAnchor="middle" className="envoy-flow-center-label">
        Your Envoy
      </text>
      <text x={layout.envoy.cx} y={layout.envoy.subY} textAnchor="middle" className="envoy-flow-center-sub">
        Coordinates under your rules
      </text>

      <g className={`envoy-flow-fade ${trusted ? 'is-on' : ''}`}>
        <rect x={layout.trust.x} y={layout.trust.y} width="174" height="36" rx="18" fill="#f1cb6e" />
        <path
          d={`M ${layout.trust.shieldX} ${layout.trust.y + 11} l8 3 v7 q-4 6 -8 8 q-6 -3 -8 -8 v-7Z`}
          fill="none"
          stroke="#6c4c1a"
          strokeWidth="1.5"
        />
        <text x={layout.trust.textX} y={layout.trust.textY} fontWeight="780" fontSize="15" fill="#503d20">
          Trust Center
        </text>
      </g>
      <g className={`envoy-flow-fade ${trusted ? 'is-on' : ''}`}>
        <rect x={layout.access.x} y={layout.access.y} width="166" height="34" rx="17" fill="#183c44" stroke="#6bdfb7" />
        <text x={layout.access.textX} y={layout.access.textY} textAnchor="middle" fill="#a7f3cd" fontSize="15" fontWeight="700">
          ✓ Access permitted
        </text>
      </g>

      {layout.calendars.map((calendar, index) => (
        <g key={index === 0 ? 'your-calendar' : 'their-calendar'} className={`envoy-flow-calendar ${booked ? 'is-done' : ''}`} filter={`url(#${uid}-shadow)`}>
          <rect
            x={calendar.card.x}
            y={calendar.card.y}
            width={calendar.card.w}
            height={calendar.card.h}
            rx={calendar.card.rx}
            fill="#fbfaff"
          />
          <text x={calendar.titleX} y={calendar.titleY} className="envoy-flow-calendar-title">
            {index === 0 ? 'Your calendar' : 'Their calendar'}
          </text>
          <path d={`M ${calendar.lineX1} ${calendar.lineY} H ${calendar.lineX2}`} stroke="#e4def7" strokeWidth="1.5" />
          <g className="envoy-flow-ghost">
            {calendar.ghosts.map((ghost) => (
              <rect key={`${ghost.x}-${ghost.y}`} x={ghost.x} y={ghost.y} width="53" height="28" rx="7" fill="#eeeafd" />
            ))}
          </g>
          <g className="envoy-flow-confirmed">
            <rect
              x={calendar.confirmed.x}
              y={calendar.confirmed.y}
              width={calendar.confirmed.w}
              height={calendar.confirmed.h}
              rx={calendar.confirmed.rx}
              fill="#d9f9e7"
              stroke="#8adab0"
            />
            <text x={calendar.bookedX} y={calendar.bookedY} textAnchor="middle" className="envoy-flow-calendar-booked">
              ✓ Meeting booked
            </text>
            <text x={calendar.bookedX} y={calendar.noteY} textAnchor="middle" className="envoy-flow-calendar-text">
              {index === 0 ? 'Added to your calendar' : 'Invitation received'}
            </text>
          </g>
        </g>
      ))}

      <g className={`envoy-flow-fade ${booked ? 'is-on' : ''}`}>
        <rect x={layout.booked.x} y={layout.booked.y} width="208" height="37" rx="18" fill="#19423d" stroke="#79dfac" />
        <text x={layout.booked.textX} y={layout.booked.textY} textAnchor="middle" fontSize="16" fill="#acffcd" fontWeight="730">
          ✓ Both calendars updated
        </text>
      </g>
      <g className={`envoy-flow-fade ${outbound ? 'is-on' : ''}`}>
        <text x={layout.note.x} y={layout.note.y} textAnchor="middle" fill="#cfc8ff" fontSize="16">
          No calendar details exposed to the requesting agent
        </text>
      </g>
    </svg>
  );
}

type EnvoyFlowProps = {
  className?: string;
};

export default function EnvoyFlow({ className = '' }: EnvoyFlowProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const incomingMotionH = useRef<SVGAnimateMotionElement>(null);
  const outgoingMotionAH = useRef<SVGAnimateMotionElement>(null);
  const outgoingMotionBH = useRef<SVGAnimateMotionElement>(null);
  const incomingMotionV = useRef<SVGAnimateMotionElement>(null);
  const outgoingMotionAV = useRef<SVGAnimateMotionElement>(null);
  const outgoingMotionBV = useRef<SVGAnimateMotionElement>(null);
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
    if (stage === 0) {
      incomingMotionH.current?.beginElement();
      incomingMotionV.current?.beginElement();
    }
    if (stage === 2) {
      outgoingMotionAH.current?.beginElement();
      outgoingMotionBH.current?.beginElement();
      outgoingMotionAV.current?.beginElement();
      outgoingMotionBV.current?.beginElement();
    }
  }, [paused, reducedMotion, source, stage]);

  const trusted = stage >= 1;
  const outbound = stage >= 2;
  const booked = stage === 3;
  const activeSource = sources[source];

  function chooseSource(index: number) {
    setTick(index * stages.length);
  }

  const diagramProps = {
    source,
    stage,
    trusted,
    outbound,
    booked,
    reducedMotion,
  };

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

      <div className="envoy-flow-stage envoy-flow-stage-horizontal mt-3">
        <EnvoyFlowDiagram
          {...diagramProps}
          layout={horizontalLayout}
          uid={`${uid}-h`}
          incomingMotion={incomingMotionH}
          outgoingMotionA={outgoingMotionAH}
          outgoingMotionB={outgoingMotionBH}
        />
      </div>
      <div className="envoy-flow-stage envoy-flow-stage-vertical mt-3">
        <EnvoyFlowDiagram
          {...diagramProps}
          layout={verticalLayout}
          uid={`${uid}-v`}
          incomingMotion={incomingMotionV}
          outgoingMotionA={outgoingMotionAV}
          outgoingMotionB={outgoingMotionBV}
        />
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
