import type { PointCode, SuitCode } from '../types';
import {
  CLASSIC_SYMBOL_PATHS,
  type ClassicSymbolKey,
  pointToClassicSymbol,
  suitToClassicSymbol,
} from './paths';

interface ClassicSymbolProps {
  x: number;
  y: number;
  size: number;
  symbol: ClassicSymbolKey;
  fill?: string;
}

function ClassicSymbol({ x, y, size, symbol, fill }: ClassicSymbolProps) {
  const scale = size / 200;
  return (
    <path
      d={CLASSIC_SYMBOL_PATHS[symbol]}
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill={fill}
    />
  );
}

interface ClassicCrownProps {
  x: number;
  y: number;
  size: number;
  gradientId: string;
  startColor: string;
  endColor: string;
  jewelColor: string;
}

function ClassicCrown({
  x,
  y,
  size,
  gradientId,
  startColor,
  endColor,
  jewelColor,
}: ClassicCrownProps) {
  const scale = size / 200;
  const fill = startColor === endColor ? startColor : `url(#${gradientId})`;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {startColor !== endColor ? (
        <defs>
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="5"
            y1="5"
            x2="100"
            y2="200"
          >
            <stop offset="0%" stopColor={startColor} />
            <stop offset="100%" stopColor={endColor} />
          </linearGradient>
        </defs>
      ) : null}

      <g fill={fill}>
        <path d={CLASSIC_SYMBOL_PATHS.r} />
        <rect x="88" y="42" width="23" height="110" rx="12" ry="12" />
        <ClassicSymbol x={86} y={18} size={27} symbol="s" />
        <rect x="40" y="150" width="120" height="24" rx="10" ry="10" />
      </g>

      <g fill={jewelColor}>
        <ClassicSymbol x={92} y={26} size={15} symbol="d" />
        <ClassicSymbol x={93} y={60} size={13} symbol="h" />
        <ClassicSymbol x={93} y={80} size={13} symbol="h" />
        <ClassicSymbol x={93} y={100} size={13} symbol="h" />
        <ClassicSymbol x={93} y={120} size={13} symbol="h" />
        <ClassicSymbol x={93} y={155} size={13} symbol="h" />
        <ClassicSymbol x={73} y={155} size={13} symbol="h" />
        <ClassicSymbol x={53} y={155} size={13} symbol="h" />
        <ClassicSymbol x={113} y={155} size={13} symbol="h" />
        <ClassicSymbol x={133} y={155} size={13} symbol="h" />
      </g>
    </g>
  );
}

export interface ClassicFaceProps {
  suit: SuitCode;
  point: PointCode;
  size: number;
  color: string;
  idPrefix: string;
}

export function ClassicFace({ suit, point, size, color, idPrefix }: ClassicFaceProps) {
  const bgGradientId = `${idPrefix}-classic-bg`;
  const isCompact = size < 100;
  const isJoker = point === 'O';
  const isRedJoker = suit === 'h' || suit === 'd';
  const suitSymbol = suitToClassicSymbol(suit);
  const pointSymbol = pointToClassicSymbol(point);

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

      {!isJoker ? (
        isCompact ? (
          <g fill={color}>
            <ClassicSymbol x={30} y={75} size={100} symbol={suitSymbol} />
            <ClassicSymbol x={15} y={15} size={50} symbol={pointSymbol} />
          </g>
        ) : (
          <g fill={color}>
            <ClassicSymbol x={40} y={65} size={70} symbol={suitSymbol} />
            <ClassicSymbol x={10} y={10} size={40} symbol={pointSymbol} />
            <ClassicSymbol x={11} y={55} size={25} symbol={suitSymbol} />
            <ClassicSymbol x={140} y={190} size={-40} symbol={pointSymbol} />
            <ClassicSymbol x={139} y={145} size={-25} symbol={suitSymbol} />
          </g>
        )
      ) : isCompact ? (
        <>
          <ClassicSymbol x={11} y={10} size={22} symbol="o" fill={color} />
          {isRedJoker ? (
            <>
              <ClassicCrown
                x={45}
                y={73}
                size={89}
                gradientId={`${idPrefix}-crown-outer`}
                startColor="#b55"
                endColor="#a22"
                jewelColor="#ffffff"
              />
              <ClassicCrown
                x={47}
                y={75}
                size={85}
                gradientId={`${idPrefix}-crown-inner`}
                startColor="#fdf98b"
                endColor="#e7bd4f"
                jewelColor="#a22"
              />
            </>
          ) : (
            <>
              <ClassicCrown
                x={45}
                y={73}
                size={89}
                gradientId={`${idPrefix}-crown-outer`}
                startColor="#000"
                endColor="#000"
                jewelColor="#ffffff"
              />
              <ClassicCrown
                x={47}
                y={75}
                size={85}
                gradientId={`${idPrefix}-crown-inner`}
                startColor="#eee"
                endColor="#888"
                jewelColor="#333"
              />
            </>
          )}
        </>
      ) : (
        <>
          <ClassicSymbol x={11} y={10} size={18} symbol="o" fill={color} />
          <ClassicSymbol x={139} y={190} size={-18} symbol="o" fill={color} />
          {isRedJoker ? (
            <>
              <ClassicCrown
                x={38}
                y={63}
                size={74}
                gradientId={`${idPrefix}-crown-outer`}
                startColor="#b55"
                endColor="#a22"
                jewelColor="#ffffff"
              />
              <ClassicCrown
                x={40}
                y={65}
                size={70}
                gradientId={`${idPrefix}-crown-inner`}
                startColor="#fdf98b"
                endColor="#e7bd4f"
                jewelColor="#a22"
              />
            </>
          ) : (
            <>
              <ClassicCrown
                x={38}
                y={63}
                size={74}
                gradientId={`${idPrefix}-crown-outer`}
                startColor="#000"
                endColor="#000"
                jewelColor="#ffffff"
              />
              <ClassicCrown
                x={40}
                y={65}
                size={70}
                gradientId={`${idPrefix}-crown-inner`}
                startColor="#eee"
                endColor="#888"
                jewelColor="#333"
              />
            </>
          )}
        </>
      )}
    </>
  );
}
