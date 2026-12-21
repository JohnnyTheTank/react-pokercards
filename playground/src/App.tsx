import pkg from '../../package.json';
import { Deck } from './Deck';
import { Details } from './Details';
import { Hero } from './Hero';
import { Playground } from './Playground';

const REPO = 'https://github.com/JohnnyTheTank/react-pokercards';

export function App() {
  return (
    <>
      <a className="skip-link" href="#playground">
        Skip to the playground
      </a>
      <nav className="topbar" aria-label="Main">
        <a className="wordmark" href="#top">
          <span aria-hidden="true">♠</span> react-pokercards
        </a>
        <div className="topbar-links">
          <a className="topbar-secondary" href="#playground">
            Playground
          </a>
          <a className="topbar-secondary" href="#deck">
            Deck
          </a>
          <a className="topbar-secondary" href={`${REPO}#readme`}>
            Docs
          </a>
          <a href={REPO}>GitHub</a>
          <a className="version" href="https://www.npmjs.com/package/react-pokercards">
            v{pkg.version}
          </a>
        </div>
      </nav>

      <main id="top">
        <Hero />
        <Playground />
        <Deck />
        <Details />
      </main>

      <footer className="footer">
        <p>
          MIT licensed. Classic card artwork adapted from{' '}
          <a href="https://github.com/Tairraos/Poker.JS">Poker.JS</a>.
        </p>
        <ul className="footer-links">
          <li>
            <a href={REPO}>Source on GitHub</a>
          </li>
          <li>
            <a href={`${REPO}/blob/master/CHANGELOG.md`}>Changelog</a>
          </li>
          <li>
            <a href={`${REPO}/issues`}>Report an issue</a>
          </li>
        </ul>
      </footer>
    </>
  );
}
