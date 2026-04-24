import { Suspense } from 'react';
import { MfeErrorBoundary } from './MfeErrorBoundary';
import { remotes } from './remoteMfes';
import './App.css';

function App() {
  return (
    <div className="App host-app">
      <header className="host-header">
        <h1>Host</h1>
        <p className="host-subtitle">
          Remotes: ports 3001–3004. Each must expose <code>./App</code> in Module Federation.
        </p>
      </header>
      <div className="mfe-grid">
        {remotes.map(({ name, port, Component }) => (
          <section key={name} className="mfe-panel" aria-label={`${name} on port ${port}`}>
            <h2 className="mfe-panel__title">
              {name} <span className="mfe-panel__port">localhost:{port}</span>
            </h2>
            <MfeErrorBoundary>
              <Suspense
                fallback={<div className="mfe-fallback">Loading {name}…</div>}
              >
                <Component />
              </Suspense>
            </MfeErrorBoundary>
          </section>
        ))}
      </div>
    </div>
  );
}

export default App;
