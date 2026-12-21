import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PokerCard from '../src';

describe('v1.1.0 Backwards Compatibility', () => {
  it('renders Ace of Spades via short="As" and point="A" suit="s"', () => {
    const { container: c1 } = render(<PokerCard short={'As'} />);
    const { container: c2 } = render(<PokerCard point={'A'} suit={'s'} />);

    const svg1 = c1.querySelector('svg');
    const svg2 = c2.querySelector('svg');
    expect(svg1).toBeInTheDocument();
    expect(svg2).toBeInTheDocument();
    expect(svg1?.getAttribute('width')).toBe('90');
    expect(svg1?.getAttribute('height')).toBe('120');
    expect(svg1?.getAttribute('aria-label')).toBe('Ace of Spades');
    expect(svg2?.getAttribute('aria-label')).toBe('Ace of Spades');
  });

  it('renders Ten of Diamonds via short="Td", point="T" suit="d", and point={10} suit="diamonds"', () => {
    const { container: c1 } = render(<PokerCard short={'Td'} />);
    const { container: c2 } = render(<PokerCard point={'T'} suit={'d'} />);
    const { container: c3 } = render(<PokerCard point={10} suit={'diamonds'} />);

    expect(c1.querySelector('svg')).toHaveAttribute('aria-label', '10 of Diamonds');
    expect(c2.querySelector('svg')).toHaveAttribute('aria-label', '10 of Diamonds');
    expect(c3.querySelector('svg')).toHaveAttribute('aria-label', '10 of Diamonds');
  });

  it('renders card back with isBackwards={true} with or without short', () => {
    const { container: c1 } = render(<PokerCard isBackwards={true} short={'2c'} />);
    const { container: c2 } = render(<PokerCard isBackwards={true} />);

    const svg1 = c1.querySelector('svg');
    const svg2 = c2.querySelector('svg');
    expect(svg1).toBeInTheDocument();
    expect(svg2).toBeInTheDocument();
    expect(svg1?.innerHTML).toContain('#BB5555');
    expect(svg1?.innerHTML).toContain('#AA2222');
    expect(svg2?.innerHTML).toContain('#BB5555');
    expect(svg2?.innerHTML).toContain('#AA2222');
  });

  it('respects custom foregroundColor, backgroundColor, size, style, className, and alt', () => {
    const { container } = render(
      <PokerCard
        isBackwards
        size={200}
        foregroundColor="#7A7BB8"
        backgroundColor="#2E319C"
        className="legacy-card"
        style={{ margin: 8 }}
        alt="Hidden opponent card"
      />,
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('width', '150');
    expect(svg).toHaveAttribute('height', '200');
    expect(svg).toHaveClass('legacy-card');
    expect(svg).toHaveStyle({ margin: '8px' });
    expect(svg).toHaveAttribute('aria-label', 'Hidden opponent card');
    expect(svg?.innerHTML).toContain('#7A7BB8');
    expect(svg?.innerHTML).toContain('#2E319C');
  });

  it('returns null when no valid card is provided and isBackwards is false', () => {
    const { container: c1 } = render(<PokerCard />);
    const { container: c2 } = render(<PokerCard short="Xx" />);
    const { container: c3 } = render(<PokerCard suit="h" />);
    const { container: c4 } = render(<PokerCard point="A" />);

    expect(c1.firstChild).toBeNull();
    expect(c2.firstChild).toBeNull();
    expect(c3.firstChild).toBeNull();
    expect(c4.firstChild).toBeNull();
  });

  it('renders immediately on the initial render without requiring a useEffect pass', () => {
    const { container } = render(<PokerCard short="Kh" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('does not pollute CanvasRenderingContext2D.prototype', () => {
    render(<PokerCard short="As" />);
    render(<PokerCard isBackwards />);

    if (typeof CanvasRenderingContext2D !== 'undefined') {
      const proto = CanvasRenderingContext2D.prototype as unknown as Record<string, unknown>;
      expect(proto.drawPokerCard).toBeUndefined();
      expect(proto.drawPokerBack).toBeUndefined();
      expect(proto.fillPokerSymbol).toBeUndefined();
    }
  });
});
