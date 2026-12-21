# Contributing to `react-pokercards`

Thank you for your interest in contributing to `react-pokercards`!

## Getting Started

1. Fork the repository and clone your fork:

   ```bash
   git clone https://github.com/<your-username>/react-pokercards.git
   cd react-pokercards
   ```
2. Install dependencies (Node.js 22.12+ or 24):

   ```bash
   npm install
   ```
3. Start the interactive playground to preview all 54 cards and options live:

   ```bash
   npm run playground
   ```

## Development Scripts

| Script               | Description                                                          |
| -------------------- | -------------------------------------------------------------------- |
| `npm run check`      | Run Biome lint, TypeScript typecheck, Vitest suite, and `tsup` build |
| `npm run lint`       | Check formatting and lint rules with Biome                           |
| `npm run format`     | Auto-format files with Biome                                         |
| `npm run typecheck`  | Run strict TypeScript checks (`tsc --noEmit`)                        |
| `npm test`           | Run the Vitest test suite once                                       |
| `npm run test:watch` | Run Vitest in watch mode                                             |
| `npm run build`      | Build dual ESM + CJS bundle and `.d.ts` files into `dist/`           |
| `npm run playground` | Launch the local Vite demo app                                       |

## Guidelines

- **Keep public API backwards compatible** unless explicitly discussed in an issue.
- **Maintain zero runtime dependencies** — everything in `src/` must stay pure React + inline SVG.
- **Ensure SSR safety** — do not access browser-only globals (`window`, `document`) during render.
- **Add tests** for new features and bug fixes under `tests/`.
- Run `npm run check` before opening a Pull Request.
