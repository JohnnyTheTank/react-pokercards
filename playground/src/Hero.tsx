import { type CSSProperties, useState } from 'react';
import { PokerCard } from '../../src';
import { dealHand, labelOf } from './cards';
import { InstallCommand } from './InstallCommand';
import { useMediaQuery } from './useMediaQuery';

const HAND_SIZE = 5;
const FIRST_HAND = ['As', 'Kh', 'Qd', 'Jc', 'Ts'];

export function Hero() {
  const [hand, setHand] = useState(FIRST_HAND);
  const [dealCount, setDealCount] = useState(0);
  const [faceDown, setFaceDown] = useState<Set<number>>(() => new Set([3]));
  const compact = useMediaQuery('(max-width: 640px)');
  const cardSize = compact ? 132 : 200;

  const deal = () => {
    setHand(dealHand(HAND_SIZE));
    setFaceDown(new Set());
    setDealCount((count) => count + 1);
  };

  const flip = (index: number) => {
    setFaceDown((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <header className="hero">
      <div className="hero-copy">
        <h1>
          Playing cards for React,
          <br />
          drawn in SVG.
        </h1>
        <p className="hero-lede">
          One component renders every card of the deck, sharp at any size, on the server and in the
          browser. No images, no canvas, no dependencies.
        </p>
        <InstallCommand />
        <div className="hero-actions">
          <a className="button button-primary" href="#playground">
            Try the playground
          </a>
          <a
            className="button button-quiet"
            href="https://github.com/JohnnyTheTank/react-pokercards#readme"
          >
            Read the docs
          </a>
        </div>
      </div>

      <div className="table">
        <ul
          className="hand"
          key={dealCount}
          style={{ '--card-h': `${cardSize}px` } as CSSProperties}
        >
          {hand.map((code, index) => {
            const offset = index - (HAND_SIZE - 1) / 2;
            const isDown = faceDown.has(index);
            const style = {
              '--x': `${offset * cardSize * (compact ? 0.36 : 0.42)}px`,
              '--y': `${Math.abs(offset) ** 2 * (compact ? 5 : 8)}px`,
              '--r': `${offset * 7}deg`,
              '--i': index,
            } as CSSProperties;
            return (
              <li key={code} className="hand-slot" style={style}>
                <button
                  type="button"
                  className="hand-card"
                  onClick={() => flip(index)}
                  aria-label={`${labelOf(code)}, ${isDown ? 'face down' : 'face up'}. Flip card`}
                >
                  <PokerCard
                    short={code}
                    variant="modern"
                    size={cardSize}
                    isBackwards={isDown}
                    flipAnimation
                    flipDuration={450}
                    alt=""
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <div className="table-controls">
          <button type="button" className="button button-felt" onClick={deal}>
            Deal a new hand
          </button>
          <p className="table-hint">Click or tap a card to flip it.</p>
        </div>
      </div>
    </header>
  );
}
