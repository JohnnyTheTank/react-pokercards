import type { PointCode, SuitCode } from './types';

/** All valid single-letter suit codes. */
export const SUIT_CODES = ['h', 'd', 's', 'c'] as const;

/** All accepted canonical suit strings (short & long). */
export const SUITS = ['h', 'hearts', 'd', 'diamonds', 's', 'spades', 'c', 'clubs'] as const;

/** All canonical normalized point codes (excluding aliases like `'T'` / `'JOKER'`). */
export const POINT_CODES = [
  'A',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
  'O',
] as const;

/** All accepted canonical point values (matching v1.1.0 + `'T'`). */
export const POINTS = ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'T', 'J', 'Q', 'K', 'O', 'JOKER'] as const;

/** Fixed width-to-height ratio of a playing card (150:200 = 3:4). */
export const CARD_ASPECT_RATIO = 3 / 4;

/** Default card height in pixels (matches v1.1.0). */
export const DEFAULT_SIZE = 120;

/** Default card back foreground color (matches v1.1.0). */
export const DEFAULT_FOREGROUND_COLOR = '#BB5555';

/** Default card back background color (matches v1.1.0). */
export const DEFAULT_BACKGROUND_COLOR = '#AA2222';

/** Default 3D flip transition duration in milliseconds. */
export const DEFAULT_FLIP_DURATION = 400;

/** Classic 2-color suit palette (matches Poker.JS). */
export const CLASSIC_SUIT_COLORS: Record<SuitCode, string> = {
  h: '#a22',
  d: '#a22',
  s: '#000',
  c: '#000',
};

/** Modern 2-color suit palette. */
export const MODERN_SUIT_COLORS: Record<SuitCode, string> = {
  h: '#dc2626',
  d: '#dc2626',
  s: '#111827',
  c: '#111827',
};

/** 4-color poker deck palette (red hearts, blue diamonds, black spades, green clubs). */
export const FOUR_COLOR_SUIT_COLORS: Record<SuitCode, string> = {
  h: '#dc2626',
  d: '#2563eb',
  s: '#111827',
  c: '#16a34a',
};

/** Human-readable English suit names for accessibility labels. */
export const SUIT_LABELS: Record<SuitCode, string> = {
  h: 'Hearts',
  d: 'Diamonds',
  s: 'Spades',
  c: 'Clubs',
};

/** Human-readable English rank names for accessibility labels. */
export const POINT_LABELS: Record<PointCode, string> = {
  A: 'Ace',
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9',
  '10': '10',
  J: 'Jack',
  Q: 'Queen',
  K: 'King',
  O: 'Joker',
};
