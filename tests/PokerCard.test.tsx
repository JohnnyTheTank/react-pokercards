import { fireEvent, render } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { FOUR_COLOR_SUIT_COLORS, POINT_CODES, PokerCard, SUIT_CODES } from '../src';

describe('PokerCard component', () => {
  it('renders all 52 cards and both jokers in classic and modern variants', () => {
    for (const variant of ['classic', 'modern'] as const) {
      for (const suit of SUIT_CODES) {
        for (const point of POINT_CODES) {
          const { container, unmount } = render(
            <PokerCard suit={suit} point={point} variant={variant} />,
          );
          const svg = container.querySelector('svg');
          expect(svg).toBeInTheDocument();
          expect(svg?.getAttribute('viewBox')).toBe('0 0 150 200');
          // Verify fixed '9' path has no invalid double-M command
          expect(svg?.innerHTML).not.toContain('MM11');
          unmount();
        }
      }
    }
  });

  it('uses compact layout below size threshold for classic (<100) and modern (<80)', () => {
    const { container: classicSmall } = render(<PokerCard short="As" size={60} />);
    const { container: classicLarge } = render(<PokerCard short="As" size={120} />);
    // Classic small has 2 paths (point + suit); classic large has 5 paths (center + 2 corners)
    expect(classicSmall.querySelectorAll('path').length).toBe(2);
    expect(classicLarge.querySelectorAll('path').length).toBe(5);

    const { container: modernSmall } = render(<PokerCard short="7h" variant="modern" size={60} />);
    const { container: modernLarge } = render(<PokerCard short="7h" variant="modern" size={120} />);
    expect(modernSmall.querySelectorAll('path').length).toBe(1);
    expect(modernLarge.querySelectorAll('path').length).toBe(9); // 7 pips + 2 corner pips
  });

  it('supports 4-color deck and custom suitColors overrides', () => {
    const { container: diamonds } = render(<PokerCard short="Ad" fourColor />);
    expect(diamonds.innerHTML).toContain(FOUR_COLOR_SUIT_COLORS.d);

    const { container: clubs } = render(<PokerCard short="Ac" fourColor />);
    expect(clubs.innerHTML).toContain(FOUR_COLOR_SUIT_COLORS.c);

    const { container: custom } = render(
      <PokerCard short="As" fourColor suitColors={{ s: '#7c3aed' }} />,
    );
    expect(custom.innerHTML).toContain('#7c3aed');
  });

  it('handles accessibility for alt="", custom alt, and omitted alt', () => {
    const { container: decorative } = render(<PokerCard short="Qh" alt="" />);
    const decSvg = decorative.querySelector('svg');
    expect(decSvg).toHaveAttribute('aria-hidden', 'true');
    expect(decSvg).not.toHaveAttribute('role');
    expect(decSvg?.querySelector('title')).toBeNull();

    const { container: custom } = render(<PokerCard short="Qh" alt="Dame Herz" />);
    const customSvg = custom.querySelector('svg');
    expect(customSvg).toHaveAttribute('role', 'img');
    expect(customSvg).toHaveAttribute('aria-label', 'Dame Herz');
    expect(customSvg?.querySelector('title')?.textContent).toBe('Dame Herz');

    const { container: auto } = render(<PokerCard short="Qh" />);
    const autoSvg = auto.querySelector('svg');
    expect(autoSvg).toHaveAttribute('role', 'img');
    expect(autoSvg).toHaveAttribute('aria-label', 'Queen of Hearts');
  });

  it('forwards ref, event handlers, and arbitrary data/aria attributes', () => {
    const ref = createRef<SVGSVGElement>();
    const onClick = vi.fn();

    const { getByTestId } = render(
      <PokerCard ref={ref} short="Ks" data-testid="king-spades" onClick={onClick} />,
    );

    const svg = getByTestId('king-spades');
    expect(ref.current).toBe(svg);
    fireEvent.click(svg);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders 3D flip wrapper and rotates when isBackwards toggles', () => {
    const onClick = vi.fn();
    const { getByTestId, rerender } = render(
      <PokerCard
        short="Ah"
        variant="modern"
        flipAnimation
        flipDuration={300}
        isBackwards={false}
        data-testid="flip-card"
        onClick={onClick}
      />,
    );

    const wrapper = getByTestId('flip-card');
    expect(wrapper).toHaveAttribute('data-flipped', 'false');
    expect(wrapper).toHaveAttribute('aria-label', 'Ace of Hearts');
    expect(wrapper.querySelectorAll('svg').length).toBe(2);

    fireEvent.click(wrapper);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <PokerCard
        short="Ah"
        variant="modern"
        flipAnimation
        flipDuration={300}
        isBackwards={true}
        data-testid="flip-card"
        onClick={onClick}
      />,
    );

    expect(wrapper).toHaveAttribute('data-flipped', 'true');
    expect(wrapper).toHaveAttribute('aria-label', 'Card back');
  });

  it('generates unique SVG defs IDs across multiple cards on the same page', () => {
    const { container } = render(
      <div>
        <PokerCard short="As" />
        <PokerCard short="Kh" />
        <PokerCard isBackwards variant="modern" />
        <PokerCard isBackwards variant="modern" />
      </div>,
    );

    const ids = Array.from(container.querySelectorAll('defs [id]')).map((el) => el.id);
    expect(ids.length).toBeGreaterThanOrEqual(4);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('updates reactively when props change to invalid', () => {
    const { container, rerender } = render(<PokerCard short="As" />);
    expect(container.querySelector('svg')).toBeInTheDocument();

    rerender(<PokerCard short="invalid" />);
    expect(container.querySelector('svg')).toBeNull();
  });
});
