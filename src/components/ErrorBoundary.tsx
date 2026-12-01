import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("The portfolio failed to render.", error, info.componentStack);
  }

  handleReset = () => {
    window.location.hash = "#/";
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div role="alert" className="flex min-h-screen items-center justify-center bg-paper px-6 py-16 text-center">
        <div className="max-w-md">
          <p className="eyebrow text-stone">Something went wrong</p>
          <h1 className="mt-4 font-display text-4xl leading-tight tracking-tight text-ink">
            This page hit a snag.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Nothing is lost. Head back to the homepage and try again, or reload the site.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-clay-deep"
            >
              Back to the homepage
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex h-11 items-center rounded-full border border-ink/25 px-5 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
            >
              Reload the site
            </button>
          </div>
        </div>
      </div>
    );
  }
}
