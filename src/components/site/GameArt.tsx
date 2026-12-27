import type { ReactNode } from 'react';

/* Original line-and-shape drawings, one per game. All share a 320x200 frame. */
const Ball = ({ x, y, r = 16 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(-30) scale(${r / 16})`}>
    <circle r="16" fill="#ab1f2d" />
    <path
      d="M-3-15.700v31.400M3-15.700v31.400"
      stroke="#fff"
      strokeWidth="1.500"
      strokeDasharray="2.500 2"
    />
  </g>
);
const Stumps = ({ x, y, h = 90 }: { x: number; y: number; h?: number }) => (
  <g fill="#e6c28a">
    {[0, 18, 36].map((d) => (
      <rect key={d} x={x + d} y={y - h} width="8" height={h} rx="3" />
    ))}
    <rect x={x} y={y - h - 6} width="21" height="5" rx="2" />
    <rect x={x + 23} y={y - h - 6} width="21" height="5" rx="2" />
  </g>
);
const Bat = ({ x, y, angle = 0, s = 1 }: { x: number; y: number; angle?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
    <rect x="-5" y="-62" width="10" height="46" rx="4" fill="#14231f" />
    <path d="M-15-12Q-15-20-5-22H5q10 2 10 10v92q0 10-15 10t-15-10z" fill="#e6c28a" />
    <path d="M0-14v96" stroke="#b98d4e" strokeWidth="3" />
  </g>
);
const rays: [number, number][] = [
  [-105, -40],
  [-70, -72],
  [-10, -84],
  [60, -78],
  [112, -30],
  [88, 52],
  [-60, 66],
  [-118, 18],
];

export type ArtName =
  | 'superOver'
  | 'topOfOff'
  | 'wagonWheel'
  | 'scorebook'
  | 'highCatch'
  | 'theToss'
  | 'middleIt'
  | 'fieldSetter';

const fielders: [number, number][] = [
  [52, 78],
  [92, 148],
  [118, 62],
  [204, 46],
  [262, 84],
  [232, 142],
  [160, 168],
  [206, 108],
];

const art: Record<ArtName, [string, ReactNode]> = {
  superOver: [
    '#1c6b8c',
    <>
      <path d="M0 150h320v50H0z" fill="#2f8460" />
      <Stumps x={228} y={164} />
      {[34, 66, 98, 130, 162, 194].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={42 + i * 5}
          r="11"
          fill={i < 5 ? '#ffffff' : 'none'}
          stroke="#fff"
          strokeWidth="3"
        />
      ))}
      <Ball x={196} y={122} r={20} />
    </>,
  ],
  topOfOff: [
    '#cfdfe4',
    <>
      <path d="M100 200 135 70h50l35 130z" fill="#a9825a" />
      <Stumps x={138} y={150} h={80} />
      <path
        d="M40 0Q90 150 142 66"
        fill="none"
        stroke="#14231f"
        strokeWidth="3"
        strokeDasharray="7 7"
      />
      <Ball x={136} y={64} />
    </>,
  ],
  wagonWheel: [
    '#2f8460',
    <>
      <ellipse cx="160" cy="100" rx="140" ry="90" fill="#3b9a70" stroke="#fff" strokeWidth="3" />
      {rays.map(([x, y], i) => (
        <path
          key={i}
          d={`M160 100l${x} ${y}`}
          stroke={i % 3 ? '#e6c28a' : '#ffffff'}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <rect x="150" y="76" width="20" height="48" fill="#d9bd8d" />
    </>,
  ],
  scorebook: [
    '#e6c28a',
    <>
      <g transform="rotate(-5 160 100)">
        <rect x="50" y="28" width="220" height="148" rx="4" fill="#fff" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4, 5].map((c) => (
            <rect
              key={`${r}${c}`}
              x={64 + c * 33}
              y={44 + r * 31}
              width="27"
              height="24"
              fill={(r * 5 + c * 3) % 7 === 0 ? '#ab1f2d' : (r + c) % 3 ? '#d6e3e9' : '#0f3d34'}
            />
          ))
        )}
      </g>
    </>,
  ],
  highCatch: [
    '#143f63',
    <>
      {[34, 262].map((x) => (
        <g key={x}>
          <path d={`M${x + 12} 58v112`} stroke="#8fb0c9" strokeWidth="5" />
          <rect x={x - 6} y="34" width="36" height="26" rx="3" fill="#8fb0c9" />
          {[0, 1, 2].map((c) =>
            [0, 1].map((r) => (
              <circle key={`${c}${r}`} cx={x + 2 + c * 10} cy={42 + r * 10} r="3.500" fill="#fff" />
            ))
          )}
        </g>
      ))}
      <path d="M0 160Q160 128 320 160v40H0z" fill="#2f8460" />
      <ellipse cx="192" cy="172" rx="22" ry="6" fill="#0f3d34" />
      <path
        d="M92 164Q124-20 190 58"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="4 9"
        strokeLinecap="round"
      />
      <Ball x={192} y={70} r={20} />
    </>,
  ],
  theToss: [
    '#ab1f2d',
    <>
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={i}
          cx={78 + i * 38}
          cy={150 - i * 26}
          rx={30}
          ry={8 + i * 5}
          fill="none"
          stroke="#fff"
          strokeOpacity={0.3 + i * 0.15}
          strokeWidth="3"
        />
      ))}
      <circle cx="232" cy="66" r="42" fill="#e6c28a" />
      <circle cx="232" cy="66" r="33" fill="none" stroke="#a5783a" strokeWidth="3" />
      <path
        d="M232 66c-5-9-9-12-13-12a12 12 0 0 0 0 24c4 0 8-3 13-12s9-12 13-12a12 12 0 0 1 0 24c-4 0-8-3-13-12z"
        fill="none"
        stroke="#a5783a"
        strokeWidth="5"
      />
    </>,
  ],
  middleIt: [
    '#f0b9a8',
    <>
      <path
        d="M214 30l24-18M232 56l32-6M224 84l28 12"
        stroke="#ab1f2d"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <Bat x={136} y={70} angle={-28} s={1.15} />
      <Ball x={196} y={70} r={24} />
    </>,
  ],
  fieldSetter: [
    '#0f3d34',
    <>
      <ellipse cx="160" cy="100" rx="142" ry="88" fill="#2f8460" />
      <ellipse
        cx="160"
        cy="100"
        rx="76"
        ry="52"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="8 7"
      />
      <rect x="151" y="78" width="18" height="44" fill="#d9bd8d" />
      {fielders.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="9" fill="#fff" />
          <circle cx={x} cy={y} r="4" fill="#143f63" />
        </g>
      ))}
    </>,
  ],
};

export function GameArt({ name, className = '' }: { name: ArtName; className?: string }) {
  const [background, drawing] = art[name];
  return (
    <svg
      className={`game-art ${className}`}
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="320" height="200" fill={background} />
      {drawing}
    </svg>
  );
}
