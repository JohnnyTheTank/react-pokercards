import { useState } from 'react';
import PokerCard, {
  type CardVariant,
  DEFAULT_BACKGROUND_COLOR,
  DEFAULT_FOREGROUND_COLOR,
  POINT_CODES,
  SUIT_CODES,
} from '../../src';

const HAND_CARDS = ['As', 'Kh', 'Qd', 'Jc', '10s'] as const;
const RANK_CODES = POINT_CODES.filter((p) => p !== 'O');

export function App() {
  const [variant, setVariant] = useState<CardVariant>('classic');
  const [fourColor, setFourColor] = useState(false);
  const [size, setSize] = useState(120);
  const [fgColor, setFgColor] = useState(DEFAULT_FOREGROUND_COLOR);
  const [bgColor, setBgColor] = useState(DEFAULT_BACKGROUND_COLOR);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({
    Qd: true,
    '10s': true,
  });

  const toggleCard = (code: string) => {
    setFlipped((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 20px 64px' }}>
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: '0 0 8px', fontSize: 28 }}>react-pokercards v1.2.0 Playground</h1>
        <p style={{ margin: 0, color: '#cbd5e1' }}>
          Pure inline SVG playing cards — 100% backwards compatible with v1.1.0.
        </p>
      </header>

      {/* Controls */}
      <section
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 20,
          alignItems: 'center',
          padding: 16,
          borderRadius: 12,
          background: 'rgba(15, 23, 42, 0.55)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          marginBottom: 32,
        }}
      >
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Variant:</span>
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value as CardVariant)}
            style={{ padding: '6px 10px', borderRadius: 6 }}
          >
            <option value="classic">classic (v1 default)</option>
            <option value="modern">modern</option>
          </select>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={fourColor}
            onChange={(e) => setFourColor(e.target.checked)}
          />
          <span>4-Color Deck</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Size: {size}px</span>
          <input
            type="range"
            min={48}
            max={220}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>Back FG:</span>
          <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} />
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>Back BG:</span>
          <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
        </label>
      </section>

      {/* Interactive 3D Flip Hand */}
      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 18, margin: '0 0 12px' }}>Interactive 3D Flip (click any card)</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {HAND_CARDS.map((code) => (
            <PokerCard
              key={code}
              short={code}
              variant={variant}
              fourColor={fourColor}
              size={Math.max(size, 110)}
              foregroundColor={fgColor}
              backgroundColor={bgColor}
              flipAnimation
              isBackwards={Boolean(flipped[code])}
              onClick={() => toggleCard(code)}
              style={{ cursor: 'pointer', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.35))' }}
            />
          ))}
        </div>
      </section>

      {/* Legacy v1.1.0 API Examples */}
      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 18, margin: '0 0 12px' }}>v1.1.0 API Backwards Compatibility</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
          <PokerCard short="As" />
          <PokerCard point="A" suit="s" />
          <PokerCard short="Td" />
          <PokerCard point="T" suit="d" />
          <PokerCard isBackwards short="2c" />
          <PokerCard isBackwards foregroundColor="#7A7BB8" backgroundColor="#2E319C" />
        </div>
      </section>

      {/* Full Deck Gallery */}
      <section>
        <h2 style={{ fontSize: 18, margin: '0 0 16px' }}>Full 54-Card Deck + Card Back</h2>
        {SUIT_CODES.map((suit) => (
          <div key={suit} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {RANK_CODES.map((point) => (
              <PokerCard
                key={`${point}${suit}`}
                suit={suit}
                point={point}
                size={size}
                variant={variant}
                fourColor={fourColor}
              />
            ))}
          </div>
        ))}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
          <PokerCard suit="h" point="JOKER" size={size} variant={variant} fourColor={fourColor} />
          <PokerCard suit="s" point="JOKER" size={size} variant={variant} fourColor={fourColor} />
          <PokerCard
            isBackwards
            size={size}
            variant={variant}
            foregroundColor={fgColor}
            backgroundColor={bgColor}
          />
        </div>
      </section>
    </div>
  );
}
