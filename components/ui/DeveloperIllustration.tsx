interface DeveloperIllustrationProps {
  className?: string;
}

interface CodeLine {
  x1: number;
  x2: number;
  y: number;
  isAccent: boolean;
}

const CODE_LINES: readonly CodeLine[] = [
  { x1: 140, x2: 200, y: 202, isAccent: true },
  { x1: 152, x2: 232, y: 218, isAccent: false },
  { x1: 152, x2: 214, y: 234, isAccent: false },
  { x1: 164, x2: 238, y: 250, isAccent: false },
  { x1: 140, x2: 176, y: 266, isAccent: true },
];

const LIGHT_RAY_PATHS = [
  'M 409 52 V 45',
  'M 393 58 L 388 53',
  'M 425 58 L 430 53',
  'M 387 74 H 380',
  'M 431 74 H 438',
] as const;

const THOUGHT_TRAIL_DOTS = [
  { cx: 386, cy: 160, r: 4, delay: '0s' },
  { cx: 392, cy: 146, r: 6, delay: '0.3s' },
] as const;

const THOUGHT_BUBBLE_PATH =
  'M 350 90 a 22 22 0 0 1 8 -40 a 28 28 0 0 1 50 -14 a 26 26 0 0 1 46 10 ' +
  'a 22 22 0 0 1 14 38 a 24 24 0 0 1 -30 26 a 28 24 0 0 1 -44 4 a 24 22 0 0 1 -44 -24 Z';

const ILLUSTRATION_STYLES = `
  .dev-code-line { stroke-dasharray: 1; stroke-dashoffset: 0; }

  @keyframes dev-type-line {
    0% { stroke-dashoffset: 1; }
    18%, 80% { stroke-dashoffset: 0; }
    96%, 100% { stroke-dashoffset: -1; }
  }
  @keyframes dev-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
  @keyframes dev-arm-near { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(2.4deg); } }
  @keyframes dev-arm-far { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(2deg); } }
  @keyframes dev-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
  @keyframes dev-pop {
    0% { opacity: 0; transform: scale(0.4); }
    25%, 80% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.4); }
  }
  @keyframes dev-glow {
    0%, 100% { opacity: 0.3; transform: scale(0.9); }
    50% { opacity: 1; transform: scale(1.15); }
  }
  @keyframes dev-ray { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
  @keyframes dev-steam {
    0% { opacity: 0; transform: translateY(4px); }
    40% { opacity: 0.8; }
    100% { opacity: 0; transform: translateY(-8px); }
  }
  @keyframes dev-sway { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
  @keyframes dev-twinkle {
    0%, 100% { opacity: 0.5; transform: scale(0.7); }
    50% { opacity: 1; transform: scale(1.15); }
  }

  @media (prefers-reduced-motion: no-preference) {
    .dev-code-line { animation: dev-type-line 9s ease-in-out infinite backwards; }
    .dev-cursor { animation: dev-blink 1s steps(1) infinite; }
    .dev-arm-near { transform-origin: 386px 246px; animation: dev-arm-near 0.45s ease-in-out infinite; }
    .dev-arm-far { transform-origin: 392px 244px; animation: dev-arm-far 0.45s ease-in-out 0.22s infinite; }
    .dev-bubble { animation: dev-float 5s ease-in-out infinite; }
    .dev-token { animation: dev-float 4s ease-in-out infinite; }
    .dev-trail-dot { transform-box: fill-box; transform-origin: center; animation: dev-pop 2.4s ease-in-out infinite backwards; }
    .dev-glow { transform-box: fill-box; transform-origin: center; animation: dev-glow 2.4s ease-in-out infinite; }
    .dev-ray { animation: dev-ray 2.4s ease-in-out infinite; }
    .dev-steam { animation: dev-steam 2.8s ease-in-out infinite; }
    .dev-plant-leaves { transform-origin: 482px 342px; animation: dev-sway 5s ease-in-out infinite; }
    .dev-sparkle { transform-box: fill-box; transform-origin: center; animation: dev-twinkle 3s ease-in-out infinite; }
  }
`;

export function DeveloperIllustration({ className = '' }: DeveloperIllustrationProps) {
  return (
    <svg
      viewBox="0 0 520 390"
      role="img"
      aria-label="A developer typing on a laptop while an idea lights up in a thought bubble"
      className={`h-auto w-full fill-none stroke-ink ${className}`}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <style>{ILLUSTRATION_STYLES}</style>

      {/* Floor */}
      <path d="M 16 372 H 510" className="stroke-ink/25" strokeWidth={2} strokeDasharray="4 8" />

      {/* Plant */}
      <g>
        <g className="dev-plant-leaves">
          <path d="M 482 342 C 482 320 470 308 460 304" className="stroke-ink/70" />
          <path d="M 482 342 C 484 318 496 308 506 302" className="stroke-ink/70" />
          <path d="M 482 342 V 308" className="stroke-ink/70" />
        </g>
        <path d="M 468 342 H 496 L 492 371 H 472 Z" className="fill-paper" />
        <path d="M 470 352 H 494" className="stroke-pen" strokeWidth={2} />
      </g>

      {/* Chair */}
      <path d="M 440 340 V 236" strokeWidth={3} />
      <path d="M 366 340 H 440" strokeWidth={3} />
      <path d="M 404 340 V 368 M 382 371 H 426" />

      {/* Desk legs */}
      <path d="M 50 312 V 372 M 318 312 V 372" />

      {/* Legs under the desk */}
      <path d="M 412 328 L 352 330 L 350 364" strokeWidth={18} />
      <path d="M 412 328 L 352 330 L 350 364" className="stroke-paper" strokeWidth={13} />
      <path d="M 350 367 H 328" strokeWidth={7} />

      {/* Desk top */}
      <rect x={30} y={300} width={330} height={12} rx={3} className="fill-paper" />

      {/* Coffee mug with steam */}
      <g>
        <rect x={44} y={272} width={26} height={28} rx={4} className="fill-paper" />
        <path d="M 70 279 q 12 0 12 10 q 0 9 -12 9" />
        <path d="M 50 262 q -5 -7 0 -13" className="dev-steam stroke-ink/40" />
        <path d="M 60 262 q -5 -7 0 -13" className="dev-steam stroke-ink/40" style={{ animationDelay: '1.2s' }} />
      </g>

      {/* Laptop */}
      <g>
        <rect x={125} y={176} width={160} height={108} rx={6} className="fill-paper" strokeWidth={3} />
        <circle cx={136} cy={186} r={2.2} className="fill-pen stroke-none" />
        <circle cx={146} cy={186} r={2.2} className="fill-amber-400 stroke-none" />
        <circle cx={156} cy={186} r={2.2} className="fill-ink/30 stroke-none" />
        <path d="M 128 194 H 282" className="stroke-ink/20" strokeWidth={1.5} />

        {CODE_LINES.map(({ x1, x2, y, isAccent }, index) => (
          <path
            key={y}
            d={`M ${x1} ${y} H ${x2}`}
            pathLength={1}
            strokeLinecap="butt"
            strokeWidth={3}
            className={`dev-code-line ${isAccent ? 'stroke-pen' : 'stroke-ink/60'}`}
            style={{ animationDelay: `${index * 0.7}s` }}
          />
        ))}
        <rect x={182} y={259} width={6} height={14} className="dev-cursor fill-pen stroke-none" />

        <rect x={105} y={286} width={200} height={14} rx={4} className="fill-paper" strokeWidth={3} />
        <path d="M 186 291 H 224" className="stroke-ink/30" strokeWidth={2} />
      </g>

      {/* Far arm */}
      <g className="dev-arm-far">
        <path d="M 394 246 L 380 288 L 296 284" strokeWidth={15} />
        <path d="M 394 246 L 380 288 L 296 284" className="stroke-paper" strokeWidth={10.5} />
        <circle cx={294} cy={284} r={6} className="fill-paper" />
      </g>

      {/* Torso */}
      <path d="M 384 232 C 372 252 372 292 378 326 H 430 C 434 290 428 252 412 232 Z" className="fill-paper" />
      <path d="M 384 232 q 14 10 28 0" />
      <path d="M 392 242 V 260" className="stroke-pen" strokeWidth={2} />

      {/* Near arm */}
      <g className="dev-arm-near">
        <path d="M 384 248 L 366 292 L 314 288" strokeWidth={16} />
        <path d="M 384 248 L 366 292 L 314 288" className="stroke-paper" strokeWidth={11.5} />
        <circle cx={312} cy={288} r={7} className="fill-paper" />
      </g>

      {/* Head */}
      <circle cx={392} cy={208} r={24} className="fill-paper" />
      <path d="M 369 208 L 361 215 L 369 218" />
      <path
        d="M 368 202 C 366 178 402 170 414 190 C 419 199 417 211 413 218 C 406 200 386 194 368 202 Z"
        className="fill-ink"
      />
      <circle cx={398} cy={212} r={4} className="fill-paper" strokeWidth={2} />
      <circle cx={377} cy={210} r={1.8} className="fill-ink stroke-none" />
      <path d="M 375 222 q 3 2 7 0" strokeWidth={2} />

      {/* Thought trail */}
      {THOUGHT_TRAIL_DOTS.map(({ cx, cy, r, delay }) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          className="dev-trail-dot fill-paper"
          style={{ animationDelay: delay }}
        />
      ))}

      {/* Thought bubble with light bulb */}
      <g className="dev-bubble">
        <path d={THOUGHT_BUBBLE_PATH} className="fill-paper" />
        <circle cx={409} cy={74} r={22} className="dev-glow fill-amber-300/50 stroke-none" />
        <circle cx={409} cy={74} r={15} className="fill-amber-100" />
        <path d="M 402 88 V 96 H 416 V 88" />
        <path d="M 404 100 H 414" />
        <path d="M 403 76 l 3 -6 l 3 6 l 3 -6 l 3 6" className="stroke-pen" strokeWidth={2} />
        {LIGHT_RAY_PATHS.map((rayPath, index) => (
          <path
            key={rayPath}
            d={rayPath}
            className="dev-ray stroke-pen"
            strokeWidth={2}
            style={{ animationDelay: `${index * 0.15}s` }}
          />
        ))}
      </g>

      {/* Handwritten note */}
      <text
        x={190}
        y={52}
        fontSize={30}
        transform="rotate(-6 190 52)"
        className="fill-pen stroke-none font-hand font-bold"
      >
        idea!
      </text>
      <path d="M 254 56 Q 298 38 342 62" className="stroke-pen" strokeWidth={2} />
      <path d="M 337 54 L 343 63 L 332 63" className="stroke-pen" strokeWidth={2} />

      {/* Floating code tokens and sparkles */}
      <g className="dev-token">
        <text x={70} y={126} fontSize={18} className="fill-pen stroke-none font-mono font-bold">
          {'</>'}
        </text>
      </g>
      <g className="dev-token" style={{ animationDelay: '1.2s' }}>
        <text x={196} y={130} fontSize={18} className="fill-ink/50 stroke-none font-mono font-bold">
          {'{ }'}
        </text>
      </g>
      <path
        d="M 136 56 L 139.5 66.5 L 150 70 L 139.5 73.5 L 136 84 L 132.5 73.5 L 122 70 L 132.5 66.5 Z"
        className="dev-sparkle fill-pen/20 stroke-pen"
        strokeWidth={2}
      />
    </svg>
  );
}
