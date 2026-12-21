import { CLASSIC_SYMBOL_PATHS, inwardRoundRectPath } from './paths';

export interface ClassicBackProps {
  foregroundColor: string;
  backgroundColor: string;
  idPrefix: string;
}

const INNER_CONCAVE_PATH = inwardRoundRectPath(26, 26, 96, 148, 24);

export function ClassicBack({ foregroundColor, backgroundColor, idPrefix }: ClassicBackProps) {
  const bgGradientId = `${idPrefix}-classic-back-bg`;

  return (
    <>
      <defs>
        <linearGradient
          id={bgGradientId}
          gradientUnits="userSpaceOnUse"
          x1="5"
          y1="5"
          x2="55"
          y2="200"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e0e0e0" />
        </linearGradient>
      </defs>

      {/* Outer card shell */}
      <rect
        x="0.5"
        y="0.5"
        width="149"
        height="199"
        rx="16"
        ry="16"
        fill={`url(#${bgGradientId})`}
        stroke="#666666"
        strokeWidth="1"
      />

      {/* Colored back body & inner border */}
      <rect x="10" y="10" width="130" height="180" rx="8" ry="8" fill={backgroundColor} />
      <rect
        x="18.5"
        y="18.5"
        width="113"
        height="163"
        rx="4"
        ry="4"
        fill="none"
        stroke={foregroundColor}
        strokeWidth="1"
      />

      {/* Concave-cornered foreground panel + corner spades */}
      <g fill={foregroundColor}>
        <path d={INNER_CONCAVE_PATH} />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(24 24) scale(0.1)" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(106 24) scale(0.1)" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(44 176) scale(-0.1)" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(126 176) scale(-0.1)" />
      </g>

      {/* Center background medallion & ornaments */}
      <g fill={backgroundColor}>
        <rect x="50" y="40" width="50" height="120" rx="24" ry="24" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(32 54) scale(0.43)" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(30 60) scale(0.08)" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(104 60) scale(0.08)" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(30 128) scale(0.08)" />
        <path d={CLASSIC_SYMBOL_PATHS.s} transform="translate(104 128) scale(0.08)" />
      </g>

      {/* Center spade outline + club emblem */}
      <path
        d={CLASSIC_SYMBOL_PATHS.s}
        transform="translate(31.5 53.5) scale(0.435)"
        fill="none"
        stroke={foregroundColor}
        strokeWidth={1 / 0.435}
      />
      <path
        d={CLASSIC_SYMBOL_PATHS.c}
        transform="translate(50 75) scale(0.25)"
        fill={foregroundColor}
      />
    </>
  );
}
