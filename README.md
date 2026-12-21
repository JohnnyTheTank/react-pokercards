# react-pokercards

[![npm version](https://img.shields.io/npm/v/react-pokercards.svg)](https://www.npmjs.com/package/react-pokercards)
[![npm downloads](https://img.shields.io/npm/dm/react-pokercards.svg)](https://www.npmjs.com/package/react-pokercards)
[![CI](https://github.com/JohnnyTheTank/react-pokercards/actions/workflows/ci.yml/badge.svg)](https://github.com/JohnnyTheTank/react-pokercards/actions/workflows/ci.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

Crisp, zero-dependency inline SVG poker cards for React (`16.8` – `19`), with full SSR & React Server Components support and 100% backwards compatibility with `v1.1.0`.

👉 **[Live Interactive Playground](https://johnnythetank.github.io/react-pokercards/)** — preview all 54 cards, `classic` & `modern` styles, 4-color deck, custom card backs, and 3D flip animations.

## Features

- **Pure Inline SVG** — Razor-sharp at any resolution or Retina display, zero `<canvas>` usage, zero `CanvasRenderingContext2D.prototype` mutation.
- **SSR & RSC Ready** — Works out of the box in Next.js, Remix, Astro, and React Server Components.
- **100% v1.1.0 API Compatible** — Drop-in upgrade for existing `<PokerCard />` usage.
- **Two Built-in Designs** — Classic Poker.JS vector style (`variant="classic"`, default) and a clean modern playing card deck (`variant="modern"`).
- **4-Color Deck & Custom Suit Colors** — Optional `fourColor` mode or per-suit `suitColors` overrides.
- **Optional 3D Flip Animation** — Smooth CSS 3D card flip via `flipAnimation` with zero external stylesheets.
- **Accessible & Ref-Friendly** — Full `forwardRef`, SVG/DOM prop forwarding (`onClick`, `data-*`, `aria-*`), and smart `alt` / `aria-label` handling.
- **Dual ESM + CJS & Strict TypeScript** — Full type definitions and helper exports (`parseCard`, `SUITS`, `POINTS`).

## Installation

```bash
npm install react-pokercards
```

```bash
yarn add react-pokercards
```

```bash
pnpm add react-pokercards
```

## Usage

```tsx
import PokerCard from 'react-pokercards';
// Named export is also available:
// import { PokerCard } from 'react-pokercards';
```

Display the Ace of Spades:

```tsx
<PokerCard short="As" />
// or
<PokerCard point="A" suit="s" />
```

Display the Ten of Diamonds:

```tsx
<PokerCard short="Td" />
// or
<PokerCard short="10d" />
// or
<PokerCard point="T" suit="d" />
// or
<PokerCard point={10} suit="diamonds" />
```

Display the card back:

```tsx
<PokerCard isBackwards short="2c" />
// or
<PokerCard isBackwards />
// or with custom colors
<PokerCard isBackwards foregroundColor="#7A7BB8" backgroundColor="#2E319C" />
```

### Modern Design, 4-Color Deck & 3D Flip

```tsx
import { useState } from 'react';
import PokerCard from 'react-pokercards';

function InteractiveCard() {
  const [hidden, setHidden] = useState(true);

  return (
    <PokerCard
      short="Qd"
      variant="modern"
      fourColor
      size={160}
      flipAnimation
      flipDuration={400}
      isBackwards={hidden}
      onClick={() => setHidden((prev) => !prev)}
      style={{ cursor: 'pointer' }}
    />
  );
}
```

## Props

| Prop              | Type                                                                        | Default        | Description                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `short`           | `string`                                                                    | `undefined`    | Shorthand notation (`'As'`, `'Td'`, `'10h'`, `'2c'`, `'Oh'`, case-insensitive). Evaluated when `suit` and `point` are unset. |
| `suit`            | `'h' \| 'hearts' \| 'd' \| 'diamonds' \| 's' \| 'spades' \| 'c' \| 'clubs'` | `undefined`    | Card suit (case-insensitive).                                                                                                |
| `point`           | `'A' \| 2–10 \| '2'–'10' \| 'T' \| 'J' \| 'Q' \| 'K' \| 'O' \| 'JOKER'`     | `undefined`    | Card rank/point (`'O'` / `'JOKER'` for Jokers, `'T'` for 10).                                                                |
| `size`            | `number`                                                                    | `120`          | Card height in pixels. Width is automatically `size * 3 / 4`.                                                                |
| `isBackwards`     | `boolean`                                                                   | `false`        | Renders the card back instead of the face.                                                                                   |
| `foregroundColor` | `string`                                                                    | `'#BB5555'`    | Card back foreground color.                                                                                                  |
| `backgroundColor` | `string`                                                                    | `'#AA2222'`    | Card back background color.                                                                                                  |
| `variant`         | `'classic' \| 'modern'`                                                     | `'classic'`    | Visual card style (`'classic'` preserves the classic Poker.JS look).                                                         |
| `fourColor`       | `boolean`                                                                   | `false`        | Enables 4-color deck (red hearts, blue diamonds, black spades, green clubs).                                                 |
| `suitColors`      | `Partial<Record<'h' \| 'd' \| 's' \| 'c', string>>`                         | `undefined`    | Custom color override per suit (takes precedence over `fourColor`).                                                          |
| `flipAnimation`   | `boolean`                                                                   | `false`        | Enables CSS 3D flip animation when `isBackwards` toggles.                                                                    |
| `flipDuration`    | `number`                                                                    | `400`          | Flip transition duration in milliseconds.                                                                                    |
| `alt`             | `string`                                                                    | auto-generated | Accessible label (`alt=""` marks decorative; omitted generates e.g. `"Ace of Spades"`).                                      |
| `className`       | `string`                                                                    | `undefined`    | CSS class name applied to the root element.                                                                                  |
| `style`           | `React.CSSProperties`                                                       | `undefined`    | Inline styles applied to the root element.                                                                                   |
| `...rest`         | `SVGProps<SVGSVGElement>`                                                   | —              | Forwarded to the root element (`onClick`, `data-*`, `aria-*`, etc.), plus `ref`.                                             |

## Named Helper Exports

```ts
import {
  PokerCard,
  parseCard,
  parseShort,
  normalizeSuit,
  normalizePoint,
  getCardLabel,
  SUITS,
  SUIT_CODES,
  POINTS,
  POINT_CODES,
  CLASSIC_SUIT_COLORS,
  MODERN_SUIT_COLORS,
  FOUR_COLOR_SUIT_COLORS,
} from 'react-pokercards';
```

## Development

```bash
npm install
npm run check       # Biome lint + TypeScript typecheck + Vitest + tsup build
npm run playground  # Launch local Vite demo app
```

## Credits

The classic card vector paths are adapted from [Tairraos/Poker.JS](https://github.com/Tairraos/Poker.JS) (MIT license).

## License

MIT
