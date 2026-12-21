export interface PipPosition {
  x: number;
  y: number;
  inverted?: boolean;
}

/**
 * Authentic playing-card pip coordinates inside the `viewBox="0 0 150 200"` card frame.
 * Center is (75, 100). Pips are placed symmetrically with inverted bottom halves.
 */
export const MODERN_PIP_LAYOUTS: Record<
  '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10',
  readonly PipPosition[]
> = {
  '2': [
    { x: 75, y: 46 },
    { x: 75, y: 154, inverted: true },
  ],
  '3': [
    { x: 75, y: 46 },
    { x: 75, y: 100 },
    { x: 75, y: 154, inverted: true },
  ],
  '4': [
    { x: 52, y: 46 },
    { x: 98, y: 46 },
    { x: 52, y: 154, inverted: true },
    { x: 98, y: 154, inverted: true },
  ],
  '5': [
    { x: 52, y: 46 },
    { x: 98, y: 46 },
    { x: 75, y: 100 },
    { x: 52, y: 154, inverted: true },
    { x: 98, y: 154, inverted: true },
  ],
  '6': [
    { x: 52, y: 46 },
    { x: 98, y: 46 },
    { x: 52, y: 100 },
    { x: 98, y: 100 },
    { x: 52, y: 154, inverted: true },
    { x: 98, y: 154, inverted: true },
  ],
  '7': [
    { x: 52, y: 46 },
    { x: 98, y: 46 },
    { x: 75, y: 73 },
    { x: 52, y: 100 },
    { x: 98, y: 100 },
    { x: 52, y: 154, inverted: true },
    { x: 98, y: 154, inverted: true },
  ],
  '8': [
    { x: 52, y: 46 },
    { x: 98, y: 46 },
    { x: 75, y: 73 },
    { x: 52, y: 100 },
    { x: 98, y: 100 },
    { x: 75, y: 127, inverted: true },
    { x: 52, y: 154, inverted: true },
    { x: 98, y: 154, inverted: true },
  ],
  '9': [
    { x: 52, y: 42 },
    { x: 98, y: 42 },
    { x: 52, y: 80 },
    { x: 98, y: 80 },
    { x: 75, y: 100 },
    { x: 52, y: 120, inverted: true },
    { x: 98, y: 120, inverted: true },
    { x: 52, y: 158, inverted: true },
    { x: 98, y: 158, inverted: true },
  ],
  '10': [
    { x: 52, y: 42 },
    { x: 98, y: 42 },
    { x: 75, y: 61 },
    { x: 52, y: 80 },
    { x: 98, y: 80 },
    { x: 52, y: 120, inverted: true },
    { x: 98, y: 120, inverted: true },
    { x: 75, y: 139, inverted: true },
    { x: 52, y: 158, inverted: true },
    { x: 98, y: 158, inverted: true },
  ],
};
