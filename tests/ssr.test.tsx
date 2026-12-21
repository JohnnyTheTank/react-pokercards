import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import PokerCard from '../src';

describe('SSR compatibility', () => {
  it('renders classic, modern, back, and flip cards via renderToString without DOM canvas', () => {
    const classicHtml = renderToString(<PokerCard short="As" />);
    const modernHtml = renderToString(<PokerCard short="10h" variant="modern" fourColor />);
    const backHtml = renderToString(<PokerCard isBackwards variant="modern" />);
    const flipHtml = renderToString(<PokerCard short="Qd" flipAnimation isBackwards />);
    const emptyHtml = renderToString(<PokerCard />);

    expect(classicHtml).toContain('<svg');
    expect(classicHtml).toContain('Ace of Spades');
    expect(modernHtml).toContain('<svg');
    expect(modernHtml).toContain('10 of Hearts');
    expect(backHtml).toContain('<svg');
    expect(backHtml).toContain('Card back');
    expect(flipHtml).toContain('rotateY(180deg)');
    expect(emptyHtml).toBe('');
  });
});
