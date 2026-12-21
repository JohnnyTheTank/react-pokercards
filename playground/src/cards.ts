import { type CardVariant, getCardLabel, POINT_CODES, parseShort, SUIT_CODES } from '../../src';

const RANKS = POINT_CODES.filter((point) => point !== 'O');

/** All 52 regular cards plus both jokers, as shorthand codes. */
export const FULL_DECK: string[] = [
  ...SUIT_CODES.flatMap((suit) => RANKS.map((point) => `${point}${suit}`)),
  'Oh',
  'Os',
];

export function labelOf(short: string): string {
  return getCardLabel(parseShort(short), false);
}

export function dealHand(count: number): string[] {
  const pool = FULL_DECK.filter((code) => !code.startsWith('O'));
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j] as string, pool[i] as string];
  }
  return pool.slice(0, count);
}

export interface CardConfig {
  short: string;
  variant: CardVariant;
  fourColor: boolean;
  size: number;
  isBackwards: boolean;
  flipAnimation: boolean;
  foregroundColor: string;
  backgroundColor: string;
}

export const DEFAULT_CONFIG: CardConfig = {
  short: 'Qh',
  variant: 'modern',
  fourColor: false,
  size: 220,
  isBackwards: false,
  flipAnimation: true,
  foregroundColor: '#BB5555',
  backgroundColor: '#AA2222',
};

/** Builds the JSX for a configuration, listing only props that differ from the component defaults. */
export function toJsx(config: CardConfig): string {
  const props: string[] = [`short="${config.short}"`];
  if (config.variant !== 'classic') props.push(`variant="${config.variant}"`);
  if (config.fourColor) props.push('fourColor');
  if (config.size !== 120) props.push(`size={${config.size}}`);
  if (config.flipAnimation) props.push('flipAnimation');
  if (config.isBackwards) props.push('isBackwards');
  if (config.foregroundColor.toUpperCase() !== '#BB5555') {
    props.push(`foregroundColor="${config.foregroundColor}"`);
  }
  if (config.backgroundColor.toUpperCase() !== '#AA2222') {
    props.push(`backgroundColor="${config.backgroundColor}"`);
  }

  const oneLine = `<PokerCard ${props.join(' ')} />`;
  if (oneLine.length <= 60) return oneLine;
  return `<PokerCard\n${props.map((prop) => `  ${prop}`).join('\n')}\n/>`;
}
