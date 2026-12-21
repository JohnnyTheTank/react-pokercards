import type { CSSProperties, SVGProps } from 'react';

/** Single-letter poker suit code. */
export type SuitCode = 'h' | 'd' | 's' | 'c';

/** Full English poker suit name. */
export type SuitName = 'hearts' | 'diamonds' | 'spades' | 'clubs';

/** Accepted canonical suit values. */
export type Suit = SuitCode | SuitName;

/** Canonical normalized card rank/point code (`'O'` represents Joker). */
export type PointCode =
  | 'A'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | 'J'
  | 'Q'
  | 'K'
  | 'O';

/** Accepted canonical rank/point values (including numeric 2–10 and `'T'` / `'JOKER'` aliases). */
export type Point = PointCode | 'T' | 'JOKER' | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

/** Permissive input type for `suit` prop to preserve full v1 compatibility. */
export type SuitInput = Suit | (string & {});

/** Permissive input type for `point` prop to preserve full v1 compatibility. */
export type PointInput = Point | number | (string & {});

/** Visual design style of the card. */
export type CardVariant = 'classic' | 'modern';

/** Optional per-suit color overrides. */
export type SuitColors = Partial<Record<SuitCode, string>>;

/** Normalized representation of a playing card. */
export interface ParsedCard {
  suit: SuitCode;
  point: PointCode;
}

/** Input accepted by `parseCard`. */
export interface CardInput {
  short?: string;
  suit?: SuitInput;
  point?: PointInput;
}

/** Props for the `PokerCard` component. 100% backwards compatible with v1.1.0. */
export interface PokerCardProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** Custom inline styles applied to the root element. */
  style?: CSSProperties;
  /** Custom CSS class name applied to the root element. */
  className?: string;
  /**
   * Accessible label for the card.
   * - Non-empty string: sets `role="img"`, `aria-label`, and SVG `<title>`.
   * - Empty string `""`: marks the card as decorative (`aria-hidden="true"`).
   * - Omitted (`undefined`): generates a descriptive label (e.g. `"Ace of Spades"` or `"Card back"`).
   */
  alt?: string;
  /** Card height in pixels. Width is computed at a fixed 3:4 aspect ratio (`size * 0.75`). Default: `120`. */
  size?: number;
  /** Render the card back instead of the face. Default: `false`. */
  isBackwards?: boolean;
  /** Foreground accent color of the card back. Default: `'#BB5555'`. */
  foregroundColor?: string;
  /** Background color of the card back. Default: `'#AA2222'`. */
  backgroundColor?: string;
  /** Shorthand card notation (e.g. `'As'`, `'Td'`, `'2c'`, `'10h'`, `'Oh'`). */
  short?: string;
  /** Card suit (e.g. `'s'`, `'spades'`, `'h'`, `'hearts'`, `'d'`, `'diamonds'`, `'c'`, `'clubs'`). */
  suit?: SuitInput;
  /** Card rank/point (e.g. `'A'`, `2`–`10`, `'2'`–`'10'`, `'T'`, `'J'`, `'Q'`, `'K'`, `'O'`, `'JOKER'`). */
  point?: PointInput;
  /** Visual card style: `'classic'` (default, Poker.JS vector look) or `'modern'`. */
  variant?: CardVariant;
  /** Use a 4-color deck (red hearts, blue diamonds, black spades, green clubs). Default: `false`. */
  fourColor?: boolean;
  /** Custom color overrides per suit (`{ h, d, s, c }`). Takes precedence over `fourColor`. */
  suitColors?: SuitColors;
  /** Enable smooth CSS 3D flip animation when `isBackwards` toggles. Default: `false`. */
  flipAnimation?: boolean;
  /** Duration of the 3D flip animation in milliseconds. Default: `400`. */
  flipDuration?: number;
}
