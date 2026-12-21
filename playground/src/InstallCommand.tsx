import { useState } from 'react';
import { useCopy } from './useCopy';

const MANAGERS = {
  npm: 'npm install react-pokercards',
  pnpm: 'pnpm add react-pokercards',
  yarn: 'yarn add react-pokercards',
} as const;

type Manager = keyof typeof MANAGERS;

export function InstallCommand() {
  const [manager, setManager] = useState<Manager>('npm');
  const [copied, copy] = useCopy();
  const command = MANAGERS[manager];

  return (
    <div className="install">
      <div className="install-tabs" role="radiogroup" aria-label="Package manager">
        {(Object.keys(MANAGERS) as Manager[]).map((name) => (
          // biome-ignore lint/a11y/useSemanticElements: styled as tabs, behaves as a radio group
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={manager === name}
            className="install-tab"
            onClick={() => setManager(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="install-line">
        <code>
          <span aria-hidden="true" className="install-prompt">
            ${' '}
          </span>
          {command}
        </code>
        <button type="button" className="copy-button" onClick={() => copy(command)}>
          {copied === command ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
