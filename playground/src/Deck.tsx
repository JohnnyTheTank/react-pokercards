import { useState } from 'react';
import { type CardVariant, PokerCard } from '../../src';
import { FULL_DECK, labelOf } from './cards';
import { useCopy } from './useCopy';
import { useMediaQuery } from './useMediaQuery';

export function Deck() {
  const [variant, setVariant] = useState<CardVariant>('classic');
  const [fourColor, setFourColor] = useState(false);
  const [copied, copy] = useCopy();
  const compact = useMediaQuery('(max-width: 640px)');
  const size = compact ? 84 : 100;

  return (
    <section id="deck" className="section deck" aria-labelledby="deck-title">
      <div className="section-head deck-head">
        <div>
          <h2 id="deck-title">The whole deck</h2>
          <p>52 cards and two jokers in both designs. Click a card to copy its code.</p>
        </div>
        <div className="deck-options">
          <div className="segmented" role="radiogroup" aria-label="Design">
            {(['classic', 'modern'] as CardVariant[]).map((name) => (
              <label key={name} className="segment">
                <input
                  type="radio"
                  name="deck-variant"
                  checked={variant === name}
                  onChange={() => setVariant(name)}
                />
                <span>{name === 'classic' ? 'Classic' : 'Modern'}</span>
              </label>
            ))}
          </div>
          <label className="switch">
            <input
              type="checkbox"
              role="switch"
              aria-checked={fourColor}
              checked={fourColor}
              onChange={(event) => setFourColor(event.target.checked)}
            />
            <span className="switch-track" aria-hidden="true" />
            Four colors
          </label>
        </div>
      </div>

      <ul
        className="deck-grid"
        style={{ gridTemplateColumns: `repeat(auto-fill, ${size * 0.75}px)` }}
      >
        {FULL_DECK.map((code) => {
          const snippet = `<PokerCard short="${code}" />`;
          return (
            <li key={code}>
              <button
                type="button"
                className="deck-card"
                onClick={() => copy(snippet)}
                aria-label={`${labelOf(code)}. Copy ${snippet}`}
              >
                <PokerCard
                  short={code}
                  size={size}
                  variant={variant}
                  fourColor={fourColor}
                  alt=""
                />
                <span className="deck-code">{code}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <p
        className="toast"
        role="status"
        aria-live="polite"
        data-visible={copied ? 'true' : 'false'}
      >
        {copied ? (
          <>
            Copied <code>{copied}</code>
          </>
        ) : null}
      </p>
    </section>
  );
}
