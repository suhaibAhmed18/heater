import { Component, type ErrorInfo, type ReactElement, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Optional replacement UI; defaults to a calm, branded message with a reload. */
  fallback?: ReactNode;
}
interface State {
  error: Error | null;
}

/**
 * One crashing section never takes the page down: wrap route elements (router.tsx does)
 * and any third-party-ish widget. Header/footer stay usable.
 */
export class ErrorBoundary extends Component<Props, State> {
  override state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // BACKEND: POST /api/client-errors — ship error.message + info.componentStack
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  override render(): ReactNode {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback) return this.props.fallback;
    return <DefaultFallback onRetry={() => this.setState({ error: null })} />;
  }
}

function DefaultFallback({ onRetry }: { onRetry: () => void }): ReactElement {
  return (
    <section role="alert" className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-h2">Something went wrong on this page.</h1>
      <p className="mt-4 text-ink-2">
        The rest of the site still works. You can try again, or call us and we will sort it out by phone.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 font-medium text-accent-ink hover:bg-accent-hover"
        >
          Try again
        </button>
        <a href="/" className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-5 font-medium">
          Back to home
        </a>
      </div>
    </section>
  );
}
