import { getCardLabel, PokerCard, parseShort } from '../../src';
import { useMediaQuery } from './useMediaQuery';

const SIZES = [36, 72, 144, 216];
const COMPACT_SIZES = [32, 64, 120, 176];
const LABEL_EXAMPLES = [
  { short: 'Ah', props: {}, note: 'Generated' },
  { short: 'Ks', props: { alt: 'Dealer’s up card' }, note: 'Your own alt text' },
  { short: '7c', props: { alt: '' }, note: 'Decorative' },
] as const;

const SERVER_SNIPPET = `// app/page.tsx: a Server Component
import { PokerCard } from 'react-pokercards';

export default function Page() {
  return <PokerCard short="Ah" size={200} />;
}`;

export function Details() {
  const compact = useMediaQuery('(max-width: 640px)');
  const sizes = compact ? COMPACT_SIZES : SIZES;

  return (
    <section className="section details" aria-labelledby="details-title">
      <div className="section-head">
        <h2 id="details-title">Built for real apps</h2>
      </div>

      <div className="detail">
        <div className="detail-text">
          <h3>Sharp at every size</h3>
          <p>
            Cards are vector graphics, so a tiny chip and a large hero card come from the same
            component and stay crisp on any screen. Set the height with <code>size</code>; the width
            follows at 3:4.
          </p>
        </div>
        <div className="detail-demo sizes">
          {sizes.map((size) => (
            <figure key={size}>
              <PokerCard short="As" size={size} variant="modern" />
              <figcaption>{size}px</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="detail">
        <div className="detail-text">
          <h3>Labelled for screen readers</h3>
          <p>
            Every card announces itself, for example as “Ace of Hearts”. Pass <code>alt</code> to
            say something else, or an empty <code>alt</code> when the card is only decoration.
          </p>
        </div>
        <div className="detail-demo labels">
          {LABEL_EXAMPLES.map((example) => {
            const alt = 'alt' in example.props ? example.props.alt : undefined;
            const announced =
              alt === undefined ? getCardLabel(parseShort(example.short), false) : alt;
            return (
              <figure key={example.short}>
                <PokerCard short={example.short} size={120} {...example.props} />
                <figcaption>
                  <span className="label-note">{example.note}</span>
                  {announced ? <q>{announced}</q> : <span>Hidden from screen readers</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="detail">
        <div className="detail-text">
          <h3>Renders on the server</h3>
          <p>
            No browser APIs during render, so cards work in Server Components and SSR with Next.js,
            Remix or Astro. React 16.8 to 19, ESM and CommonJS, types included, zero dependencies.
          </p>
        </div>
        <div className="detail-demo">
          <pre className="code-block">
            <code>{SERVER_SNIPPET}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
