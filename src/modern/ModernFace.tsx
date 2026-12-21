import { CLASSIC_SYMBOL_PATHS } from '../classic/paths';
import type { PointCode, SuitCode } from '../types';
import { MODERN_PIP_LAYOUTS } from './pipLayouts';

const FONT_FAMILY =
  "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

interface ModernPipProps {
  cx: number;
  cy: number;
  size: number;
  suit: SuitCode;
  color: string;
  inverted?: boolean;
  opacity?: number;
}

function ModernPip({ cx, cy, size, suit, color, inverted = false, opacity }: ModernPipProps) {
  const scale = size / 200;
  const rotation = inverted ? ` rotate(180 ${cx} ${cy})` : '';
  return (
    <g transform={rotation || undefined} opacity={opacity}>
      <path
        d={CLASSIC_SYMBOL_PATHS[suit]}
        transform={`translate(${cx - size / 2} ${cy - size / 2}) scale(${scale})`}
        fill={color}
      />
    </g>
  );
}

interface CornerIndexProps {
  point: PointCode;
  suit: SuitCode;
  color: string;
}

function CornerIndex({ point, suit, color }: CornerIndexProps) {
  const isTen = point === '10';
  return (
    <g>
      <text
        x="17"
        y="27"
        textAnchor="middle"
        fill={color}
        fontFamily={FONT_FAMILY}
        fontSize={isTen ? 18 : 20}
        fontWeight={700}
        letterSpacing={isTen ? -1.4 : 0}
      >
        {point}
      </text>
      <ModernPip cx={17} cy={41} size={14} suit={suit} color={color} />
    </g>
  );
}

interface CourtEmblemProps {
  point: 'J' | 'Q' | 'K';
  suit: SuitCode;
  color: string;
}

function CourtEmblem({ point, suit, color }: CourtEmblemProps) {
  return (
    <g>
      {/* Clean inner court frame */}
      <rect
        x="34"
        y="24"
        width="82"
        height="152"
        rx="7"
        ry="7"
        fill={color}
        fillOpacity="0.045"
        stroke={color}
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <rect
        x="38"
        y="28"
        width="74"
        height="144"
        rx="4"
        ry="4"
        fill="none"
        stroke={color}
        strokeOpacity="0.14"
        strokeWidth="0.8"
      />

      {/* Corner pips inside court frame */}
      <ModernPip cx={49} cy={40} size={13} suit={suit} color={color} opacity={0.85} />
      <ModernPip cx={101} cy={160} size={13} suit={suit} color={color} inverted opacity={0.85} />

      {/* Subtle top/bottom ornamental dividers */}
      <line x1="50" y1="62" x2="100" y2="62" stroke={color} strokeOpacity="0.22" strokeWidth="1" />
      <line
        x1="50"
        y1="138"
        x2="100"
        y2="138"
        stroke={color}
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Royal emblem in center */}
      {point === 'K' ? (
        <g fill={color}>
          {/* Royal Crown */}
          <path d="M51,110 L46,84 L61,95 L75,76 L89,95 L104,84 L99,110 Z" />
          <rect x="51" y="113" width="48" height="7" rx="3" />
          <circle cx="46" cy="81" r="2.8" />
          <circle cx="75" cy="72" r="3.4" />
          <circle cx="104" cy="81" r="2.8" />
          <ModernPip cx={75} cy={99} size={12} suit={suit} color="#ffffff" />
        </g>
      ) : point === 'Q' ? (
        <g fill={color}>
          {/* Royal Diadem / Coronet */}
          <path d="M52,111 C50,98 53,86 58,82 L66,97 L75,77 L84,97 L92,82 C97,86 100,98 98,111 Z" />
          <rect x="52" y="114" width="46" height="6" rx="3" />
          <circle cx="58" cy="79" r="2.6" />
          <circle cx="75" cy="73" r="3.2" />
          <circle cx="92" cy="79" r="2.6" />
          <circle cx="65" cy="105" r="2.2" fill="#ffffff" />
          <circle cx="75" cy="103" r="2.6" fill="#ffffff" />
          <circle cx="85" cy="105" r="2.2" fill="#ffffff" />
        </g>
      ) : (
        <g fill={color}>
          {/* Jack Heraldic Shield & Crest */}
          <path d="M54,77 H96 V101 C96,114 85,123 75,127 C65,123 54,114 54,101 Z" />
          <ModernPip cx={75} cy={100} size={22} suit={suit} color="#ffffff" />
          <path
            d="M62,73 L75,66 L88,73"
            fill="none"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
}

interface ModernJokerProps {
  isRed: boolean;
  color: string;
}

function ModernJoker({ isRed, color }: ModernJokerProps) {
  const accent = isRed ? '#f59e0b' : '#64748b';
  const letters = ['J', 'O', 'K', 'E', 'R'];

  return (
    <g>
      {/* Vertical JOKER index top-left & mirrored bottom-right */}
      <g fill={color} fontFamily={FONT_FAMILY} fontSize="11" fontWeight={800} textAnchor="middle">
        {letters.map((letter, idx) => (
          <text key={`tl-${letter}`} x="17" y={25 + idx * 12}>
            {letter}
          </text>
        ))}
      </g>
      <g
        transform="rotate(180 75 100)"
        fill={color}
        fontFamily={FONT_FAMILY}
        fontSize="11"
        fontWeight={800}
        textAnchor="middle"
      >
        {letters.map((letter, idx) => (
          <text key={`br-${letter}`} x="17" y={25 + idx * 12}>
            {letter}
          </text>
        ))}
      </g>

      {/* Center frame & jester emblem */}
      <rect
        x="34"
        y="24"
        width="82"
        height="152"
        rx="8"
        ry="8"
        fill={color}
        fillOpacity="0.045"
        stroke={color}
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />

      {/* Stylized 3-point jester cap */}
      <g transform="translate(75 96)">
        <path
          d="M-26,18 C-30,-4 -24,-22 -14,-16 C-10,-14 -7,-2 -4,4 C-2,-12 0,-26 0,-26 C0,-26 2,-12 4,4 C7,-2 10,-14 14,-16 C24,-22 30,-4 26,18 Z"
          fill={color}
        />
        <circle cx="-18" cy="-19" r="4.2" fill={accent} />
        <circle cx="0" cy="-29" r="4.8" fill={accent} />
        <circle cx="18" cy="-19" r="4.2" fill={accent} />
        <rect x="-25" y="18" width="50" height="8" rx="4" fill={accent} />
        {/* Decorative diamond jewels */}
        <path d="M0,2 L4,7 L0,12 L-4,7 Z" fill="#ffffff" />
        <path d="M-14,6 L-11,10 L-14,14 L-17,10 Z" fill="#ffffff" opacity="0.85" />
        <path d="M14,6 L17,10 L14,14 L11,10 Z" fill="#ffffff" opacity="0.85" />
      </g>
    </g>
  );
}

export interface ModernFaceProps {
  suit: SuitCode;
  point: PointCode;
  size: number;
  color: string;
  idPrefix: string;
}

export function ModernFace({ suit, point, size, color, idPrefix }: ModernFaceProps) {
  const bgGradientId = `${idPrefix}-modern-bg`;
  const isCompact = size < 80;
  const isJoker = point === 'O';
  const isRedJoker = suit === 'h' || suit === 'd';

  return (
    <>
      <defs>
        <linearGradient id={bgGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
      </defs>

      {/* Card surface */}
      <rect
        x="0.75"
        y="0.75"
        width="148.5"
        height="198.5"
        rx="11"
        ry="11"
        fill={`url(#${bgGradientId})`}
        stroke="#d4d4d8"
        strokeWidth="1.5"
      />

      {isCompact ? (
        isJoker ? (
          <ModernJoker isRed={isRedJoker} color={color} />
        ) : (
          <g>
            <text
              x="28"
              y="56"
              textAnchor="middle"
              fill={color}
              fontFamily={FONT_FAMILY}
              fontSize={point === '10' ? 40 : 46}
              fontWeight={800}
              letterSpacing={point === '10' ? -3 : 0}
            >
              {point}
            </text>
            <ModernPip cx={82} cy={134} size={86} suit={suit} color={color} />
          </g>
        )
      ) : isJoker ? (
        <ModernJoker isRed={isRedJoker} color={color} />
      ) : (
        <>
          <CornerIndex point={point} suit={suit} color={color} />
          <g transform="rotate(180 75 100)">
            <CornerIndex point={point} suit={suit} color={color} />
          </g>

          {point === 'A' ? (
            <g>
              {suit === 's' ? (
                <circle
                  cx="75"
                  cy="100"
                  r="40"
                  fill="none"
                  stroke={color}
                  strokeOpacity="0.14"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              ) : null}
              <ModernPip cx={75} cy={100} size={58} suit={suit} color={color} />
            </g>
          ) : point === 'J' || point === 'Q' || point === 'K' ? (
            <CourtEmblem point={point} suit={suit} color={color} />
          ) : (
            <g>
              {MODERN_PIP_LAYOUTS[point].map((pip) => (
                <ModernPip
                  key={`${point}-${pip.x}-${pip.y}`}
                  cx={pip.x}
                  cy={pip.y}
                  size={point === '9' || point === '10' ? 21 : 24}
                  suit={suit}
                  color={color}
                  inverted={pip.inverted}
                />
              ))}
            </g>
          )}
        </>
      )}
    </>
  );
}
