import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { failed: boolean };

/**
 * Catches a tool that failed to load (see lazyWithRetry) so the rest of the
 * page stays up and the visitor gets a Reload button instead of a blank screen.
 */
export class ChunkErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Tool failed to load:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        role="alert"
        className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center"
      >
        <p className="max-w-sm text-slate-600 dark:text-slate-300">
          This tool didn&rsquo;t finish loading. This is usually a brief connection hiccup.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-xl bg-indigo-500 px-5 py-2.5 font-semibold text-white hover:bg-indigo-600"
        >
          Reload page
        </button>
      </div>
    );
  }
}
