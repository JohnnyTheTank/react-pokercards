import { POINT_LABELS, SUIT_LABELS } from './constants';
import type { CardInput, ParsedCard, PointCode, SuitCode } from './types';

const SUIT_MAP: Record<string, SuitCode> = {
  h: 'h',
  hearts: 'h',
  d: 'd',
  diamonds: 'd',
  s: 's',
  spades: 's',
  c: 'c',
  clubs: 'c',
};

const POINT_MAP: Record<string, PointCode> = {
  A: 'A',
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9',
  '10': '10',
  T: '10',
  J: 'J',
  Q: 'Q',
  K: 'K',
  O: 'O',
  JOKER: 'O',
};

/**
 * Normalize a suit input (e.g. `'s'`, `'Spades'`, `'HEARTS'`) into its single-letter `SuitCode`.
 * Returns `null` if the input is not a recognized suit.
 */
export function normalizeSuit(suit: unknown): SuitCode | null {
  if (typeof suit !== 'string') {
    return null;
  }
  const normalized = suit.trim().toLowerCase();
  return SUIT_MAP[normalized] ?? null;
}

/**
 * Normalize a rank/point input (e.g. `'A'`, `10`, `'T'`, `'2'`, `'JOKER'`) into its `PointCode`.
 * Returns `null` if the input is not a recognized card point.
 */
export function normalizePoint(point: unknown): PointCode | null {
  if (typeof point === 'number') {
    if (Number.isInteger(point) && point >= 2 && point <= 10) {
      return String(point) as PointCode;
    }
    return null;
  }
  if (typeof point !== 'string') {
    return null;
  }
  const normalized = point.trim().toUpperCase();
  return POINT_MAP[normalized] ?? null;
}

/**
 * Parse a shorthand card string such as `'As'`, `'Td'`, `'2c'`, `'10h'`, or `'Oh'`.
 * Case-insensitive. Returns `null` for invalid notations.
 */
export function parseShort(short: unknown): ParsedCard | null {
  if (typeof short !== 'string') {
    return null;
  }
  const trimmed = short.trim();
  if (trimmed.length === 2) {
    const point = normalizePoint(trimmed[0]);
    const suit = normalizeSuit(trimmed[1]);
    return point && suit ? { suit, point } : null;
  }
  if (trimmed.length === 3 && trimmed.startsWith('10')) {
    const suit = normalizeSuit(trimmed[2]);
    return suit ? { suit, point: '10' } : null;
  }
  return null;
}

/**
 * Resolve card props (`short`, `suit`, `point`) into a normalized `ParsedCard`.
 * Preserves v1.1.0 precedence: `short` is only evaluated when neither `suit` nor `point` is provided.
 */
export function parseCard({ short, suit, point }: CardInput): ParsedCard | null {
  const hasSuit = suit !== undefined && suit !== '';
  const hasPoint = point !== undefined && point !== '';

  if (short && !hasSuit && !hasPoint) {
    return parseShort(short);
  }

  const normalizedSuit = normalizeSuit(suit);
  const normalizedPoint = normalizePoint(point);

  if (normalizedSuit && normalizedPoint) {
    return { suit: normalizedSuit, point: normalizedPoint };
  }

  return null;
}

/**
 * Generate a human-readable accessible label for a card.
 */
export function getCardLabel(card: ParsedCard | null, isBackwards: boolean): string {
  if (isBackwards) {
    return 'Card back';
  }
  if (!card) {
    return '';
  }
  if (card.point === 'O') {
    return card.suit === 'h' || card.suit === 'd' ? 'Red Joker' : 'Black Joker';
  }
  return `${POINT_LABELS[card.point]} of ${SUIT_LABELS[card.suit]}`;
}
