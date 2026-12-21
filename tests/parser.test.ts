import { describe, expect, it } from 'vitest';
import { getCardLabel, normalizePoint, normalizeSuit, parseCard, parseShort } from '../src';

describe('normalizeSuit', () => {
  it('accepts all short and long suit names (case-insensitive)', () => {
    expect(normalizeSuit('h')).toBe('h');
    expect(normalizeSuit('H')).toBe('h');
    expect(normalizeSuit('hearts')).toBe('h');
    expect(normalizeSuit('Hearts')).toBe('h');
    expect(normalizeSuit('d')).toBe('d');
    expect(normalizeSuit('diamonds')).toBe('d');
    expect(normalizeSuit('s')).toBe('s');
    expect(normalizeSuit('SPADES')).toBe('s');
    expect(normalizeSuit('c')).toBe('c');
    expect(normalizeSuit('clubs')).toBe('c');
    expect(normalizeSuit('  hearts  ')).toBe('h');
  });

  it('rejects invalid suits', () => {
    expect(normalizeSuit('')).toBeNull();
    expect(normalizeSuit('x')).toBeNull();
    expect(normalizeSuit('heart')).toBeNull();
    expect(normalizeSuit('hello')).toBeNull();
    expect(normalizeSuit(undefined)).toBeNull();
    expect(normalizeSuit(null)).toBeNull();
    expect(normalizeSuit(123)).toBeNull();
  });
});

describe('normalizePoint', () => {
  it('accepts numbers, string ranks, T alias, and Joker aliases', () => {
    expect(normalizePoint('A')).toBe('A');
    expect(normalizePoint('a')).toBe('A');
    for (let n = 2; n <= 10; n += 1) {
      expect(normalizePoint(n)).toBe(String(n));
      expect(normalizePoint(String(n))).toBe(String(n));
    }
    expect(normalizePoint('T')).toBe('10');
    expect(normalizePoint('t')).toBe('10');
    expect(normalizePoint('J')).toBe('J');
    expect(normalizePoint('q')).toBe('Q');
    expect(normalizePoint('K')).toBe('K');
    expect(normalizePoint('O')).toBe('O');
    expect(normalizePoint('o')).toBe('O');
    expect(normalizePoint('JOKER')).toBe('O');
    expect(normalizePoint('joker')).toBe('O');
  });

  it('rejects invalid points', () => {
    expect(normalizePoint(0)).toBeNull();
    expect(normalizePoint(1)).toBeNull();
    expect(normalizePoint(11)).toBeNull();
    expect(normalizePoint(2.5)).toBeNull();
    expect(normalizePoint(Number.NaN)).toBeNull();
    expect(normalizePoint('1')).toBeNull();
    expect(normalizePoint('11')).toBeNull();
    expect(normalizePoint('X')).toBeNull();
    expect(normalizePoint('')).toBeNull();
    expect(normalizePoint(undefined)).toBeNull();
  });
});

describe('parseShort', () => {
  it('parses 2-char and 10x shorthand notations', () => {
    expect(parseShort('As')).toEqual({ suit: 's', point: 'A' });
    expect(parseShort('Td')).toEqual({ suit: 'd', point: '10' });
    expect(parseShort('2c')).toEqual({ suit: 'c', point: '2' });
    expect(parseShort('9h')).toEqual({ suit: 'h', point: '9' });
    expect(parseShort('Oh')).toEqual({ suit: 'h', point: 'O' });
    expect(parseShort('10s')).toEqual({ suit: 's', point: '10' });
    expect(parseShort('10H')).toEqual({ suit: 'h', point: '10' });
    expect(parseShort('as')).toEqual({ suit: 's', point: 'A' });
  });

  it('rejects malformed shorthand strings', () => {
    expect(parseShort('')).toBeNull();
    expect(parseShort('A')).toBeNull();
    expect(parseShort('Ax')).toBeNull();
    expect(parseShort('1s')).toBeNull();
    expect(parseShort('10x')).toBeNull();
    expect(parseShort('Asd')).toBeNull();
  });
});

describe('parseCard', () => {
  it('preserves v1.1.0 precedence: short only applies when suit & point are unset', () => {
    expect(parseCard({ short: 'As' })).toEqual({ suit: 's', point: 'A' });
    expect(parseCard({ suit: 's', point: 'A' })).toEqual({ suit: 's', point: 'A' });
    expect(parseCard({ short: 'As', suit: 'h', point: 'K' })).toEqual({ suit: 'h', point: 'K' });
    expect(parseCard({ short: 'As', point: 'K' })).toBeNull();
    expect(parseCard({ short: 'As', suit: 'h' })).toBeNull();
    expect(parseCard({})).toBeNull();
  });
});

describe('getCardLabel', () => {
  it('produces readable labels for faces, jokers, and backs', () => {
    expect(getCardLabel({ suit: 's', point: 'A' }, false)).toBe('Ace of Spades');
    expect(getCardLabel({ suit: 'd', point: '10' }, false)).toBe('10 of Diamonds');
    expect(getCardLabel({ suit: 'h', point: 'O' }, false)).toBe('Red Joker');
    expect(getCardLabel({ suit: 'c', point: 'O' }, false)).toBe('Black Joker');
    expect(getCardLabel({ suit: 's', point: 'A' }, true)).toBe('Card back');
    expect(getCardLabel(null, true)).toBe('Card back');
    expect(getCardLabel(null, false)).toBe('');
  });
});
