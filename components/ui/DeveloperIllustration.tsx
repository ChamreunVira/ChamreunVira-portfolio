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
  .dev-code-line {
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }

  @keyframes dev-type-line {
    0% { stroke-dashoffset: 1; }
    18%, 80% { stroke-dashoffset: 0; }
    96%, 100% { stroke-dashoffset: -1; }
  }

  @keyframes dev-blink {
    0%, 49% { opacity: 1; }
    50%, 100% { opacity: 0; }
  }

  @keyframes dev-arm-near {
    0%, 100% { transform: rotate(0deg); }
    50% { transform: rotate(2.4deg); }
  }

  @keyframes dev-arm-far {
    0%, 100% { transform: rotate(0deg); }
    50% { transform: rotate(2deg); }
  }

  @keyframes dev-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }

  @keyframes dev-pop {
    0% { opacity: 0; transform: scale(0.4); }
    25%, 80% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.4); }
  }

  @keyframes dev-glow {
    0%, 100% { opacity: 0.3; transform: scale(0.9); }
    50% { opacity: 1; transform: scale(1.15); }
  }

  @keyframes dev-ray {
    0%, 100% { opacity: 0.25; }
    50% { opacity: 1; }
  }

  @keyframes dev-steam {
    0% { opacity: 0; transform: translateY(4px); }
    40% { opacity: 0.8; }
    100% { opacity: 0; transform: translateY(-8px); }
  }

  @keyframes dev-sway {
    0%, 100% { transform: rotate(-2deg); }
    50% { transform: rotate(2deg); }
  }

  @keyframes dev-twinkle {
    0%, 100% { opacity: 0.5; transform: scale(0.7); }
    50% { opacity: 1; transform: scale(1.15); }
  }

  @media (prefers-reduced-motion: no-preference) {
    .dev-code-line {
      animation: dev-type-line 9s ease-in-out infinite backwards;
    }

    .dev-cursor {
      animation: dev-blink 1s steps(1) infinite;
    }

    .dev-arm-near {
      transform-origin: 386px 246px;
      animation: dev-arm-near 0.45s ease-in-out infinite;
    }

    .dev-arm-far {
      transform-origin: 392px 244px;
      animation: dev-arm-far 0.45s ease-in-out 0.22s infinite;
    }

    .dev-bubble {
      animation: dev-float 5s ease-in-out infinite;
    }

    .dev-token {
      animation: dev-float 4s ease-in-out infinite;
    }

    .dev-trail-dot {
      transform-box: fill-box;
      transform-origin: center;
      animation: dev-pop 2.4s ease-in-out infinite backwards;
    }

    .dev-glow {
      transform-box: fill-box;
      transform-origin: center;
      animation: dev-glow 2.4s ease-in-out infinite;
    }

    .dev-ray {
      animation: dev-ray 2.4s ease-in-out infinite;
    }

    .dev-steam {
      animation: dev-steam 2.8s ease-in-out infinite;
    }

    .dev-plant-leaves {
      transform-origin: 482px 342px;
      animation: dev-sway 5s ease-in-out infinite;
    }

    .dev-sparkle {
      transform-box: fill-box;
      transform-origin: center;
      animation: dev-twinkle 3s ease-in-out infinite;
    }
  }
`;

export function DeveloperIllustration({ className = '' }: DeveloperIllustrationProps) {
  return (
    <svg
      viewBox="0 0 520 390"
      role="img"
      aria-label="Developer wearing a blue long-sleeve shirt and black pants, coding with a Java coffee mug"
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

      {/* Developer's black pants */}
      <path d="M 412 328 L 352 330 L 350 364" strokeWidth={18} />
      <path d="M 412 328 L 352 330 L 350 364" className="stroke-ink" strokeWidth={13} />
      <path d="M 350 367 H 328" strokeWidth={7} />

      {/* Desk top */}
      <rect x={30} y={300} width={330} height={12} rx={3} className="fill-paper" />

      {/* Coffee mug */}
      <g>
        <rect x={44} y={272} width={26} height={28} rx={4} className="fill-paper" />

        <path d="M 70 279 q 12 0 12 10 q 0 9 -12 9" />

        {/* Coffee steam */}
        <path d="M 50 262 q -5 -7 0 -13" className="dev-steam stroke-ink/40" />

        <path d="M 60 262 q -5 -7 0 -13" className="dev-steam stroke-ink/40" style={{ animationDelay: '1.2s' }} />

        {/* Java brand icon - Font Awesome Java brand SVG */}
        <svg x={49} y={276} width={16} height={20} viewBox="0 0 384 512" fill="none" aria-hidden="true">
          <path
            fill="#007396"
            d="M277.74 312.9c9.8-6.7 23.4-12.5 23.4-12.5s-38.7 7-77.2 10.2c-47.1 3.9-97.7 4.7-123.1 1.3-60.1-8 33-30.1 33-30.1s-36.1-2.4-80.6 19c-52.5 25.4 130 37 224.5 12.1m-85.4-32.1c-19-42.7-83.1-80.2 0-145.8C296 53.2 242.84 0 242.84 0c21.5 84.5-75.6 110.1-110.7 162.6-23.9 35.9 11.7 74.4 60.2 118.2m114.6-176.2c.1 0-175.2 43.8-91.5 140.2 24.7 28.4-6.5 54-6.5 54s62.7-32.4 33.9-72.9c-26.9-37.8-47.5-56.6 64.1-121.3m-6.1 270.5a12.2 12.2 0 0 1-2 2.6c128.3-33.7 81.1-118.9 19.8-97.3a17.33 17.33 0 0 0-8.2 6.3 70.5 70.5 0 0 1 11-3c31-6.5 75.5 41.5-20.6 91.4M348 437.4s14.5 11.9-15.9 21.2c-57.9 17.5-240.8 22.8-291.6.7-18.3-7.9 16-19 26.8-21.3 10.8-2.4 17.7-2 17.7-2-20.3-14.3-131.3 28.1-56.4 40.2 204.2 33.1 372.4-9.1 319.4-32.8M124.44 396c-78.7 22 47.9 67.4 148.1 24.5a186 186 0 0 1-28.2-13.8c-44.7 8.5-65.4 9.1-106 4.5-33.5-3.8-13.9-15.2-13.9-15.2m179.8 97.2c-78.7 14.8-175.8 13.1-233.3 3.6 0 0 11.8 9.7 72.4 13.6 92.2 5.9 233.8-3.3 237.1-46.9 0 0-6.4 16.5-76.2 29.7M260.64 353c-59.2 11.4-93.5 11.1-136.8 6.6-33.5-3.5-11.6-19.7-11.6-19.7-86.8 28.8 48.2 61.4 169.5 25.9a60.4 60.4 0 0 1-21.1-12.8"
          />
        </svg>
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

      {/* Far arm - blue long sleeve */}
      <g className="dev-arm-far">
        <path d="M 394 246 L 380 288 L 296 284" strokeWidth={15} />
        <path d="M 394 246 L 380 288 L 296 284" className="stroke-blue-500" strokeWidth={10.5} />
        <circle cx={294} cy={284} r={6} className="fill-paper" />
      </g>

      {/* Torso - blue long-sleeve shirt */}
      <path d="M 384 232 C 372 252 372 292 378 326 H 430 C 434 290 428 252 412 232 Z" className="fill-blue-500" />

      {/* Shirt collar */}
      <path d="M 384 232 q 14 10 28 0" className="stroke-blue-700" />

      {/* Shirt detail */}
      <path d="M 392 242 V 260" className="stroke-blue-700" strokeWidth={2} />

      {/* Near arm - blue long sleeve */}
      <g className="dev-arm-near">
        <path d="M 384 248 L 366 292 L 314 288" strokeWidth={16} />
        <path d="M 384 248 L 366 292 L 314 288" className="stroke-blue-500" strokeWidth={11.5} />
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

      {/* Floating code tokens */}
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

      {/* Sparkle */}
      <path
        d="M 136 56 L 139.5 66.5 L 150 70 L 139.5 73.5 L 136 84 L 132.5 73.5 L 122 70 L 132.5 66.5 Z"
        className="dev-sparkle fill-pen/20 stroke-pen"
        strokeWidth={2}
      />
    </svg>
  );
}
