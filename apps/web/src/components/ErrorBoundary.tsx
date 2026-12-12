import { Component } from 'react';
import type { ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="error-page site-container">
        <p className="eyebrow">Something went wrong</p>
        <h1>This page could not load.</h1>
        <p>Please reload the page and try again.</p>
        <button className="button button--solid" onClick={() => window.location.reload()}>Reload page</button>
      </main>
    );
  }
}
