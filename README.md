<div align="center">

# react-pokercards

**Crisp, zero-dependency SVG playing cards for React.**
Server-rendered, accessible, typed, and a drop-in upgrade from `v1.1`.

[![npm version](https://img.shields.io/npm/v/react-pokercards?color=cb3837&logo=npm)](https://www.npmjs.com/package/react-pokercards)
[![npm downloads](https://img.shields.io/npm/dm/react-pokercards?color=cb3837)](https://www.npmjs.com/package/react-pokercards)
[![bundle size](https://img.shields.io/bundlephobia/minzip/react-pokercards?label=minzipped)](https://bundlephobia.com/package/react-pokercards)
[![CI](https://github.com/JohnnyTheTank/react-pokercards/actions/workflows/ci.yml/badge.svg)](https://github.com/JohnnyTheTank/react-pokercards/actions/workflows/ci.yml)
[![types included](https://img.shields.io/npm/types/react-pokercards?color=3178c6)](./src/types.ts)
[![license: MIT](https://img.shields.io/npm/l/react-pokercards?color=16a34a)](./LICENSE)

[**Live playground**](https://johnnythetank.github.io/react-pokercards/) ·
[Changelog](./CHANGELOG.md) ·
[npm](https://www.npmjs.com/package/react-pokercards)

<br />

<img src="https://raw.githubusercontent.com/JohnnyTheTank/react-pokercards/master/docs/hero.svg" alt="Two rows of playing cards rendered by react-pokercards: the classic design on top, the modern four-color design below, each with a card back and a joker" width="840" />

</div>

## Contents

- [Highlights](#highlights)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Card notation](#card-notation)
- [Examples](#examples)
- [API](#api)
- [Compatibility](#compatibility)
- [Upgrading from v1.1](#upgrading-from-v11)
- [Contributing](#contributing)
- [Credits & license](#credits--license)

## Highlights

- 🖋️ **Inline SVG.** Sharp at every size and pixel density. No `<canvas>`, no images, no global prototype patching.
- ⚡ **SSR and Server Components.** Renders on the server without any browser globals (Next.js, Remix, Astro and others).
- 🎨 **Two designs.** The classic Poker.JS look (default) and a clean `modern` deck, both with jokers and card backs.
- 🌈 **Colors you control.** Four-color deck, per-suit colors, and custom card-back colors.
- 🔄 **Flip animation.** An optional CSS 3D flip when the card turns over, with no stylesheet to import.
- ♿ **Accessible by default.** Labels such as "Ace of Spades" are generated for you and can be overridden or marked decorative.
- 🧩 **Ergonomic React API.** `ref` forwarding, all SVG props passed through, ESM and CommonJS builds, strict TypeScript types.
- 🪶 **Zero dependencies.** React is the only peer dependency.

## Installation

```bash
npm install react-pokercards
# or
pnpm add react-pokercards
# or
yarn add react-pokercards
```

## Quick start

```tsx
import { PokerCard } from 'react-pokercards';

export function Hand() {
  return (
    <>
      <PokerCard short="As" />
      <PokerCard short="Kh" />
      <PokerCard isBackwards />
    </>
  );
}
```

The default export works too: `import PokerCard from 'react-pokercards'`.

## Card notation

A card is described either by `short` or by `point` plus `suit`. All inputs are case-insensitive.
`short` is only read when neither `point` nor `suit` is set (the same precedence as in v1.1).

| Rank  | `point`                | `short` example | Suit     | `suit`              |
| ----- | ---------------------- | --------------- | -------- | ------------------- |
| Ace   | `'A'`                  | `'As'`          | Spades   | `'s'`, `'spades'`   |
| 2 – 9 | `2`–`9` or `'2'`–`'9'` | `'7h'`          | Hearts   | `'h'`, `'hearts'`   |
| Ten   | `10`, `'10'`, `'T'`    | `'Td'`, `'10d'` | Diamonds | `'d'`, `'diamonds'` |
| Jack  | `'J'`                  | `'Jc'`          | Clubs    | `'c'`, `'clubs'`    |
| Queen | `'Q'`                  | `'Qh'`          |          |                     |
| King  | `'K'`                  | `'Ks'`          |          |                     |
| Joker | `'O'`, `'JOKER'`       | `'Oh'`, `'Os'`  |          |                     |

Jokers take their color from the suit: `'Oh'` / `'Od'` give the red joker, `'Os'` / `'Oc'` the black one.
An invalid card renders nothing (`null`) unless `isBackwards` is set.

## Examples

### Designs and colors

```tsx
<PokerCard short="Qd" variant="modern" />
<PokerCard short="Qd" variant="modern" fourColor />
<PokerCard short="Qd" suitColors={{ d: '#7c3aed' }} />
```

`fourColor` uses red hearts, blue diamonds, black spades and green clubs.
`suitColors` overrides single suits and wins over `fourColor`.

### Card backs

```tsx
<PokerCard isBackwards />
<PokerCard isBackwards variant="modern" />
<PokerCard isBackwards foregroundColor="#7A7BB8" backgroundColor="#2E319C" />
```

### Flip animation

```tsx
import { useState } from 'react';
import { PokerCard } from 'react-pokercards';

export function FlipCard() {
  const [hidden, setHidden] = useState(true);

  return (
    <PokerCard
      short="Qd"
      variant="modern"
      size={160}
      isBackwards={hidden}
      flipAnimation
      flipDuration={400}
      onClick={() => setHidden((value) => !value)}
      style={{ cursor: 'pointer' }}
    />
  );
}
```

With `flipAnimation`, the card is wrapped in an inline `<span>` that holds both sides. `className`, `style` and the other props go to that wrapper, and `ref` points to the `<svg>` of the side currently shown.

### Accessibility

```tsx
<PokerCard short="As" />                       {/* aria-label="Ace of Spades" */}
<PokerCard short="As" alt="Your hole card" />  {/* custom label */}
<PokerCard short="As" alt="" />                {/* decorative: aria-hidden="true" */}
```

### Server rendering

No extra setup is needed. The component is safe to render on the server, and IDs for SVG gradients and patterns come from `React.useId` on React 18+, so they match during hydration.

```tsx
// app/page.tsx (Next.js App Router, a Server Component)
import { PokerCard } from 'react-pokercards';

export default function Page() {
  return <PokerCard short="Ah" size={200} />;
}
```

Add event handlers such as `onClick` or a toggled `isBackwards` from a Client Component (`'use client'`).

## API

### `<PokerCard />`

| Prop              | Type                         | Default        | Description                                                                               |
| ----------------- | ---------------------------- | -------------- | ----------------------------------------------------------------------------------------- |
| `short`           | `string`                     | –              | Shorthand such as `'As'`, `'Td'`, `'10h'` or `'Oh'`. See [Card notation](#card-notation). |
| `point`           | `PointInput`                 | –              | Rank: `'A'`, `2`–`10`, `'T'`, `'J'`, `'Q'`, `'K'`, `'O'` / `'JOKER'`.                     |
| `suit`            | `SuitInput`                  | –              | Suit: `'s'`, `'h'`, `'d'`, `'c'` or the full English name.                                |
| `size`            | `number`                     | `120`          | Card height in pixels. The width is always `size × 3 / 4`.                                |
| `variant`         | `'classic' \| 'modern'`      | `'classic'`    | Card design.                                                                              |
| `isBackwards`     | `boolean`                    | `false`        | Shows the card back.                                                                      |
| `foregroundColor` | `string`                     | `'#BB5555'`    | Accent color of the card back.                                                            |
| `backgroundColor` | `string`                     | `'#AA2222'`    | Base color of the card back.                                                              |
| `fourColor`       | `boolean`                    | `false`        | Uses a four-color deck.                                                                   |
| `suitColors`      | `{ h?, d?, s?, c?: string }` | –              | Per-suit color overrides. They take precedence over `fourColor`.                          |
| `flipAnimation`   | `boolean`                    | `false`        | Animates turning the card over when `isBackwards` changes.                                |
| `flipDuration`    | `number`                     | `400`          | Flip duration in milliseconds.                                                            |
| `alt`             | `string`                     | auto-generated | Accessible label. `""` marks the card as decorative.                                      |
| `className`       | `string`                     | –              | Class name for the root element.                                                          |
| `style`           | `CSSProperties`              | –              | Inline styles for the root element.                                                       |
| `ref`             | `Ref<SVGSVGElement>`         | –              | Forwarded to the root `<svg>` (with `flipAnimation`: the visible side).                   |
| `...rest`         | `SVGProps<SVGSVGElement>`    | –              | Any other SVG or DOM prop (`onClick`, `data-*`, `aria-*`, …) is passed through.           |

### Helpers

Small, framework-free utilities, for example to validate user input or build a deck.

```ts
import {
  getCardLabel,
  normalizePoint,
  normalizeSuit,
  parseCard,
  parseShort,
} from 'react-pokercards';

parseShort('10h'); // { suit: 'h', point: '10' }
parseCard({ point: 10, suit: 'diamonds' }); // { suit: 'd', point: '10' }
parseShort('xx'); // null
normalizeSuit('Spades'); // 's'
normalizePoint('t'); // '10'
getCardLabel(parseShort('Oh'), false); // 'Red Joker'
getCardLabel(null, true); // 'Card back'
```

| Export                                                                                                               | Description                                                  |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `parseCard({ short?, point?, suit? })`                                                                               | Resolves card props to `{ suit, point }` or `null`.          |
| `parseShort(short)`                                                                                                  | Parses shorthand notation to `{ suit, point }` or `null`.    |
| `normalizeSuit(value)` / `normalizePoint(value)`                                                                     | Maps any accepted spelling to its canonical code, or `null`. |
| `getCardLabel(card, isBackwards)`                                                                                    | The English label used for `aria-label`.                     |
| `SUIT_CODES`, `SUITS`, `POINT_CODES`, `POINTS`                                                                       | Canonical codes and all accepted values.                     |
| `SUIT_LABELS`, `POINT_LABELS`                                                                                        | English names per code.                                      |
| `CLASSIC_SUIT_COLORS`, `MODERN_SUIT_COLORS`, `FOUR_COLOR_SUIT_COLORS`                                                | Built-in color palettes.                                     |
| `DEFAULT_SIZE`, `CARD_ASPECT_RATIO`, `DEFAULT_FOREGROUND_COLOR`, `DEFAULT_BACKGROUND_COLOR`, `DEFAULT_FLIP_DURATION` | Default values.                                              |

### Types

`PokerCardProps`, `ParsedCard`, `CardInput`, `CardVariant`, `SuitCode`, `SuitName`, `Suit`, `SuitInput`, `PointCode`, `Point`, `PointInput` and `SuitColors` are exported as TypeScript types.

```ts
import type { ParsedCard, PokerCardProps } from 'react-pokercards';
```

## Compatibility

| Environment    | Support                                                            |
| -------------- | ------------------------------------------------------------------ |
| React          | 16.8 – 19                                                          |
| Rendering      | Client, SSR (`renderToString`, streaming), React Server Components |
| Module formats | ESM and CommonJS, with type definitions for both                   |
| Browsers       | All browsers with inline SVG support (every current browser)       |

## Upgrading from v1.1

`v1.2` keeps the full `v1.1` API, so existing `<PokerCard />` usage keeps working unchanged. The differences you may notice:

- Cards render as an inline `<svg>` instead of an `<img>` drawn on a `<canvas>`. Styling that targets `img` should target `svg` instead.
- Cards render on the first pass, also on the server, without a brief empty frame.
- Every card now has an accessible label. Pass `alt=""` for purely decorative cards.

See the [changelog](./CHANGELOG.md) for everything that is new.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) for the workflow.

```bash
npm install
npm run playground  # local playground at http://localhost:5173
npm run check       # lint, typecheck, tests and build
```

Security issues: please follow [SECURITY.md](./SECURITY.md) instead of opening a public issue.

## Credits & license

The classic card artwork is adapted from [Tairraos/Poker.JS](https://github.com/Tairraos/Poker.JS) (MIT).

[MIT](./LICENSE) © Jonathan Hornung
