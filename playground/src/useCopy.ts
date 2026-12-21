import { useCallback, useEffect, useRef, useState } from 'react';

/** Copies text to the clipboard and reports which value was copied last, for two seconds. */
export function useCopy(): [copied: string | null, copy: (text: string) => void] {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback((text: string) => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => {
        setCopied(text);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(null), 2000);
      })
      .catch(() => setCopied(null));
  }, []);

  return [copied, copy];
}
