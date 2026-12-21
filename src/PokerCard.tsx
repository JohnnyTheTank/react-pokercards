import { forwardRef, type HTMLAttributes } from 'react';
import { ClassicBack } from './classic/ClassicBack';
import { ClassicFace } from './classic/ClassicFace';
import {
  CARD_ASPECT_RATIO,
  CLASSIC_SUIT_COLORS,
  DEFAULT_BACKGROUND_COLOR,
  DEFAULT_FLIP_DURATION,
  DEFAULT_FOREGROUND_COLOR,
  DEFAULT_SIZE,
  FOUR_COLOR_SUIT_COLORS,
  MODERN_SUIT_COLORS,
} from './constants';
import { ModernBack } from './modern/ModernBack';
import { ModernFace } from './modern/ModernFace';
import { getCardLabel, parseCard } from './parser';
import type { CardVariant, PokerCardProps, SuitCode, SuitColors } from './types';
import { useUniqueId } from './useUniqueId';

function resolveSuitColor(
  suit: SuitCode,
  variant: CardVariant,
  fourColor: boolean,
  suitColors?: SuitColors,
): string {
  const custom = suitColors?.[suit];
  if (custom) {
    return custom;
  }
  if (fourColor) {
    return FOUR_COLOR_SUIT_COLORS[suit];
  }
  return variant === 'modern' ? MODERN_SUIT_COLORS[suit] : CLASSIC_SUIT_COLORS[suit];
}

export const PokerCard = forwardRef<SVGSVGElement, PokerCardProps>(function PokerCard(
  {
    style,
    className,
    alt,
    size = DEFAULT_SIZE,
    isBackwards = false,
    foregroundColor = DEFAULT_FOREGROUND_COLOR,
    backgroundColor = DEFAULT_BACKGROUND_COLOR,
    short,
    suit,
    point,
    variant = 'classic',
    fourColor = false,
    suitColors,
    flipAnimation = false,
    flipDuration = DEFAULT_FLIP_DURATION,
    ...rest
  },
  ref,
) {
  const idPrefix = useUniqueId('rpc');
  const backwards = Boolean(isBackwards);
  const card = parseCard({ short, suit, point });

  if (!backwards && !card) {
    return null;
  }

  const width = size * CARD_ASPECT_RATIO;
  const height = size;

  const isDecorative = alt === '';
  const explicitAriaLabel = rest['aria-label'];
  const accessibleLabel = isDecorative
    ? undefined
    : (alt ?? explicitAriaLabel ?? getCardLabel(card, backwards));

  const a11yProps = isDecorative
    ? { 'aria-hidden': rest['aria-hidden'] ?? true }
    : {
        role: rest.role ?? 'img',
        'aria-label': accessibleLabel || undefined,
      };

  const renderFaceContent = () => {
    if (!card) {
      return null;
    }
    const color = resolveSuitColor(card.suit, variant, fourColor, suitColors);
    if (variant === 'modern') {
      return (
        <ModernFace
          suit={card.suit}
          point={card.point}
          size={size}
          color={color}
          idPrefix={`${idPrefix}-f`}
        />
      );
    }
    return (
      <ClassicFace
        suit={card.suit}
        point={card.point}
        size={size}
        color={color}
        idPrefix={`${idPrefix}-f`}
      />
    );
  };

  const renderBackContent = () => {
    if (variant === 'modern') {
      return (
        <ModernBack
          foregroundColor={foregroundColor}
          backgroundColor={backgroundColor}
          idPrefix={`${idPrefix}-b`}
        />
      );
    }
    return (
      <ClassicBack
        foregroundColor={foregroundColor}
        backgroundColor={backgroundColor}
        idPrefix={`${idPrefix}-b`}
      />
    );
  };

  if (flipAnimation) {
    const wrapperRest = rest as unknown as HTMLAttributes<HTMLSpanElement>;
    const faceLayerStyle = {
      position: 'absolute' as const,
      inset: 0,
      backfaceVisibility: 'hidden' as const,
      WebkitBackfaceVisibility: 'hidden' as const,
      display: 'block',
    };

    return (
      <span
        {...wrapperRest}
        {...a11yProps}
        className={className || undefined}
        data-flipped={backwards ? 'true' : 'false'}
        style={{
          display: 'inline-block',
          width,
          height,
          perspective: '1000px',
          verticalAlign: 'middle',
          ...style,
        }}
      >
        <span
          style={{
            position: 'relative',
            display: 'block',
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d',
            transition: `transform ${flipDuration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
            transform: backwards ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          <span style={faceLayerStyle} aria-hidden={backwards || undefined}>
            {card ? (
              <svg
                ref={!backwards ? ref : undefined}
                width={width}
                height={height}
                viewBox="0 0 150 200"
                xmlns="http://www.w3.org/2000/svg"
                style={{ display: 'block', width: '100%', height: '100%' }}
                aria-hidden="true"
              >
                {renderFaceContent()}
              </svg>
            ) : null}
          </span>

          <span
            style={{
              ...faceLayerStyle,
              transform: 'rotateY(180deg)',
            }}
            aria-hidden={!backwards || undefined}
          >
            <svg
              ref={backwards ? ref : undefined}
              width={width}
              height={height}
              viewBox="0 0 150 200"
              xmlns="http://www.w3.org/2000/svg"
              style={{ display: 'block', width: '100%', height: '100%' }}
              aria-hidden="true"
            >
              {renderBackContent()}
            </svg>
          </span>
        </span>
      </span>
    );
  }

  return (
    <svg
      {...rest}
      {...a11yProps}
      ref={ref}
      width={width}
      height={height}
      viewBox="0 0 150 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className || undefined}
      style={style}
    >
      {accessibleLabel ? <title>{accessibleLabel}</title> : null}
      {backwards ? renderBackContent() : renderFaceContent()}
    </svg>
  );
});

PokerCard.displayName = 'PokerCard';

export default PokerCard;
