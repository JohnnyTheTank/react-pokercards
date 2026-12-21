// Renders docs/hero.svg (the README preview) from the built package via SSR.
// Usage: npm run build && npm run docs:hero
import { writeFileSync } from 'node:fs';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PokerCard } from '../dist/index.js';

const size = 160;
const width = size * 0.75;
const gap = 18;
const pad = 24;

const classic = [
  { short: 'As' },
  { short: 'Kh' },
  { short: 'Qd' },
  { short: 'Jc' },
  { short: 'Ts' },
];
const modern = classic.map((card) => ({ ...card, variant: 'modern', fourColor: true }));
const rows = [
  [...classic, { isBackwards: true }, { short: 'Oh' }],
  [...modern, { isBackwards: true, variant: 'modern' }, { short: 'Os', variant: 'modern' }],
];

const columns = rows[0].length;
const W = pad * 2 + columns * width + (columns - 1) * gap;
const H = pad * 2 + rows.length * size + (rows.length - 1) * gap;

const cards = rows.flatMap((row, r) =>
  row.map((props, c) =>
    h(
      'g',
      {
        key: `${r}-${c}`,
        transform: `translate(${pad + c * (width + gap)} ${pad + r * (size + gap)})`,
      },
      h(PokerCard, { ...props, size, alt: '' }),
    ),
  ),
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${renderToStaticMarkup(cards)}</svg>\n`;
writeFileSync(new URL('../docs/hero.svg', import.meta.url), svg);
console.log(`docs/hero.svg written (${W}×${H})`);
