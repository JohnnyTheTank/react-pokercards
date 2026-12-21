import * as React from 'react';

let fallbackCounter = 0;

// Detect React.useId once at module load (available in React 18+, safe fallback for React 16.8–17).
const reactUseId: (() => string) | undefined = (React as unknown as { useId?: () => string }).useId;

/**
 * Returns an SVG-safe unique ID prefix for `<defs>` elements (gradients, patterns).
 * Uses `React.useId()` on React 18+ (SSR-safe) and a stable ref-based counter on React 16.8–17.
 */
export function useUniqueId(prefix = 'rpc'): string {
  if (reactUseId) {
    const rawId = reactUseId();
    return `${prefix}-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  }

  const ref = React.useRef<string | null>(null);
  if (ref.current === null) {
    fallbackCounter += 1;
    ref.current = `${prefix}-${fallbackCounter}`;
  }
  return ref.current;
}
