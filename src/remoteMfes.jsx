import { lazy } from 'react';

/**
 * Each remote should expose a default React component, e.g. in its federation config:
 *   exposes: { './App': './src/App.jsx' }
 * Then the host can import: import('mfe1/App') → "mfe1" + "App" (key without ./)
 */
const Mfe1App = lazy(() => import('mfe1/App'));
const Mfe2App = lazy(() => import('mfe2/App'));
const Mfe3App = lazy(() => import('mfe3/App'));
const Mfe4App = lazy(() => import('mfe4/App'));

export const remotes = [
  { name: 'mfe1', port: 3001, Component: Mfe1App },
  { name: 'mfe2', port: 3002, Component: Mfe2App },
  { name: 'mfe3', port: 3003, Component: Mfe3App },
  { name: 'mfe4', port: 3004, Component: Mfe4App },
];
