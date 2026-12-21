import { type ReactNode, useId, useState } from 'react';
import { type CardVariant, POINT_CODES, PokerCard } from '../../src';
import { type CardConfig, DEFAULT_CONFIG, labelOf, toJsx } from './cards';
import { useCopy } from './useCopy';

const RANK_OPTIONS = POINT_CODES.map((point) => ({
  value: point,
  label: point === 'O' ? 'Joker' : point,
}));

const SUIT_OPTIONS = [
  { value: 's', symbol: '♠', name: 'Spades' },
  { value: 'h', symbol: '♥', name: 'Hearts' },
  { value: 'd', symbol: '♦', name: 'Diamonds' },
  { value: 'c', symbol: '♣', name: 'Clubs' },
] as const;

const BACK_PRESETS = [
  { name: 'Crimson', foreground: '#BB5555', background: '#AA2222' },
  { name: 'Royal', foreground: '#7A7BB8', background: '#2E319C' },
  { name: 'Baize', foreground: '#4F9A7A', background: '#0F5B45' },
  { name: 'Graphite', foreground: '#8A8F98', background: '#2B2F36' },
] as const;

function splitShort(short: string): { point: string; suit: string } {
  return { point: short.slice(0, -1), suit: short.slice(-1) };
}

export function Playground() {
  const [config, setConfig] = useState<CardConfig>(DEFAULT_CONFIG);
  const [copied, copy] = useCopy();
  const { point, suit } = splitShort(config.short);
  const jsx = toJsx(config);
  const snippet = `import { PokerCard } from 'react-pokercards';\n\n${jsx}`;

  const update = (patch: Partial<CardConfig>) => setConfig((current) => ({ ...current, ...patch }));
  const setCard = (nextPoint: string, nextSuit: string) =>
    update({ short: `${nextPoint === '10' ? 'T' : nextPoint}${nextSuit}` });

  return (
    <section id="playground" className="section playground" aria-labelledby="playground-title">
      <div className="section-head">
        <h2 id="playground-title">Playground</h2>
        <p>Change the props and copy the code. The card on the right is the real component.</p>
      </div>

      <div className="playground-grid">
        <form className="controls" onSubmit={(event) => event.preventDefault()}>
          <Field label="Rank">
            {(id) => (
              <select
                id={id}
                value={point === 'T' ? '10' : point}
                onChange={(event) => setCard(event.target.value, suit)}
              >
                {RANK_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <fieldset className="field">
            <legend>Suit</legend>
            <div className="segmented segmented-suits">
              {SUIT_OPTIONS.map((option) => (
                <label key={option.value} className="segment" title={option.name}>
                  <input
                    type="radio"
                    name="suit"
                    value={option.value}
                    checked={suit === option.value}
                    onChange={() => setCard(point, option.value)}
                  />
                  <span className="suit-symbol" data-suit={option.value} aria-hidden="true">
                    {option.symbol}
                  </span>
                  <span className="visually-hidden">{option.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field">
            <legend>Design</legend>
            <div className="segmented">
              {(['classic', 'modern'] as CardVariant[]).map((variant) => (
                <label key={variant} className="segment">
                  <input
                    type="radio"
                    name="variant"
                    value={variant}
                    checked={config.variant === variant}
                    onChange={() => update({ variant })}
                  />
                  <span>{variant === 'classic' ? 'Classic' : 'Modern'}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field label={`Size: ${config.size}px`}>
            {(id) => (
              <input
                id={id}
                type="range"
                min={60}
                max={320}
                step={4}
                value={config.size}
                onChange={(event) => update({ size: Number(event.target.value) })}
              />
            )}
          </Field>

          <div className="switches">
            <Switch
              label="Four-color deck"
              checked={config.fourColor}
              onChange={(fourColor) => update({ fourColor })}
            />
            <Switch
              label="Face down"
              checked={config.isBackwards}
              onChange={(isBackwards) => update({ isBackwards })}
            />
            <Switch
              label="Flip animation"
              checked={config.flipAnimation}
              onChange={(flipAnimation) => update({ flipAnimation })}
            />
          </div>

          <fieldset className="field">
            <legend>Card back</legend>
            <div className="swatches">
              {BACK_PRESETS.map((preset) => {
                const active =
                  preset.foreground === config.foregroundColor &&
                  preset.background === config.backgroundColor;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    className="swatch"
                    aria-pressed={active}
                    onClick={() =>
                      update({
                        foregroundColor: preset.foreground,
                        backgroundColor: preset.background,
                        isBackwards: true,
                      })
                    }
                  >
                    <span
                      className="swatch-chip"
                      style={{
                        background: `linear-gradient(135deg, ${preset.background} 50%, ${preset.foreground} 50%)`,
                      }}
                      aria-hidden="true"
                    />
                    {preset.name}
                  </button>
                );
              })}
            </div>
            <div className="color-inputs">
              <ColorInput
                label="Pattern"
                value={config.foregroundColor}
                onChange={(foregroundColor) => update({ foregroundColor, isBackwards: true })}
              />
              <ColorInput
                label="Base"
                value={config.backgroundColor}
                onChange={(backgroundColor) => update({ backgroundColor, isBackwards: true })}
              />
            </div>
          </fieldset>

          <button type="button" className="reset" onClick={() => setConfig(DEFAULT_CONFIG)}>
            Reset
          </button>
        </form>

        <div className="preview">
          <div className="stage">
            <button
              type="button"
              className="stage-card"
              onClick={() => update({ isBackwards: !config.isBackwards })}
              aria-label={`${config.isBackwards ? 'Card back' : labelOf(config.short)}. Flip card`}
            >
              <PokerCard
                short={config.short}
                variant={config.variant}
                fourColor={config.fourColor}
                size={config.size}
                isBackwards={config.isBackwards}
                flipAnimation={config.flipAnimation}
                foregroundColor={config.foregroundColor}
                backgroundColor={config.backgroundColor}
                alt=""
              />
            </button>
          </div>
          <div className="code">
            <pre>
              <code>{snippet}</code>
            </pre>
            <button type="button" className="copy-button" onClick={() => copy(snippet)}>
              {copied === snippet ? 'Copied' : 'Copy code'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children(id)}
    </div>
  );
}

function Switch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="switch">
      <input
        type="checkbox"
        role="switch"
        aria-checked={checked}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="switch-track" aria-hidden="true" />
      {label}
    </label>
  );
}

function ColorInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="color-input">
      <input type="color" value={value} onChange={(event) => onChange(event.target.value)} />
      <span>{label}</span>
      <code>{value.toUpperCase()}</code>
    </label>
  );
}
