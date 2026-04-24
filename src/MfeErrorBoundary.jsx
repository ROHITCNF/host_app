import { Component } from 'react';

/**
 * Catches render errors from remotes. Failed `import()` (remote down) may still
 * surface on the lazy boundary; for load failures, children may show Suspense's forever fallback without this — the remote should reject.
 */
export class MfeErrorBoundary extends Component {
  state = { hasError: false, message: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message ?? 'Unknown error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mfe-error" role="alert">
          <strong>Remote render error</strong>
          <p>{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}
