# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.2] - 2026-12-29

### Changed

- Playground site redesigned: interactive hand on a felt table, prop configurator with live code, the full deck with copy-on-click, and live demos for sizing, accessibility and server rendering.
- README mentions the previous major API only where upgrading requires it.
- Development tooling updated to Biome 2.6.12, Vite 8.4.6 and `@vitejs/plugin-react` 6.4.0, playground fonts to Fontsource 6. The library code is unchanged from 1.2.1.

## [1.2.1] - 2026-12-21

### Changed

- README rewritten: preview image, quick start, card notation, SSR and accessibility examples, full API and helper reference, upgrade notes.
- Development tooling updated to Vite 8, Vitest 5, tsup 9, Biome 2, TypeScript 6 and jsdom 31; CI now runs on Node.js 22 and 24.
- `useUniqueId` picks its implementation once at module load, so every render calls the same hooks.

## [1.2.0] - 2026-12-21

### Added

- **Pure Inline SVG Rendering**: Replaced HTML5 `<canvas>` / `toDataURL()` rendering with crisp, resolution-independent inline `<svg>` elements.
- **Full SSR & React Server Components Support**: Zero browser DOM globals required during render; works out of the box in Next.js, Remix, Astro, and React 16.8–19.
- **Modern Card Design (`variant="modern"`)**: Opt-in clean playing card style with authentic 2–10 pip layouts, minimalist court emblems (`J`, `Q`, `K`), stylized Jokers, and a geometric lattice card back. (`variant="classic"` remains the default.)
- **4-Color Deck & Custom Suit Colors**: Added `fourColor` boolean prop and `suitColors` per-suit override map (`{ h, d, s, c }`).
- **Optional 3D Flip Animation**: Added `flipAnimation` and `flipDuration` props for smooth CSS 3D flips on `isBackwards` transitions with zero external CSS required.
- **Ref & Prop Forwarding**: Implemented `React.forwardRef` and forwarded standard SVG/DOM attributes (`onClick`, `data-*`, `aria-*`, etc.).
- **Smart Accessibility (`alt`)**: Automatically generates descriptive `aria-label` / `<title>` labels (e.g. `"Ace of Spades"`, `"Card back"`) when `alt` is omitted, honors custom `alt`, and marks `alt=""` as decorative (`aria-hidden="true"`).
- **Named Helper Exports**: Exported `PokerCard`, `parseCard`, `parseShort`, `normalizeSuit`, `normalizePoint`, `getCardLabel`, `SUITS`, `SUIT_CODES`, `POINTS`, `POINT_CODES`, color palettes, and full TypeScript types.
- **Dual ESM + CJS Distribution**: Built with `tsup`, exporting `.js` (ESM), `.cjs` (CJS), `.d.ts`, and `.d.cts` with proper `package.json` `exports`.
- **Expanded Card Parsing**: Added support for `'10h'` / `'10s'` shorthand, string numeric points (`point="2"`–`"10"`), and case-insensitive suit/point inputs while preserving exact `v1.1.0` precedence.
- **Interactive Playground & Test Suite**: Added Vite playground (`npm run playground`), Vitest + Testing Library test suite (including `v1.1.0` backwards-compatibility and SSR tests), Biome linting/formatting, and GitHub Actions CI/Pages/Release workflows.

### Fixed

- Eliminated `CanvasRenderingContext2D.prototype` mutation (including overwriting the native `roundRect()` browser API).
- Fixed invalid SVG path typo (`MM11,161`) on the classic `9` rank symbol.
- Eliminated initial `null` render flash caused by `useState` + `useEffect` derived state.
- Removed deprecated `PokerCard.defaultProps` for full React 19 compatibility.
- Moved `react` from `dependencies` to `peerDependencies` (`>=16.8.0`).
- Ensured unique SVG `<defs>` IDs across multiple rendered cards on the same page.

## [1.1.0] - 2023-03-15

### Added

- TypeScript support and transpiled `dist/` output.
- Initial `PokerCard` React component based on `Poker.JS`.
