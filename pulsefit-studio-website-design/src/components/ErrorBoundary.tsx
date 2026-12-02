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
    console.error("PulseFit crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ink p-8 text-bone">
          <div className="max-w-md text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-neon">Technical foul</p>
            <h1 className="display mt-4 text-6xl">We dropped the bar.</h1>
            <p className="mt-4 leading-relaxed text-mist">
              Something went wrong on our side. Reload the page and we'll get you straight back to the workout.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-8 cursor-pointer bg-lime px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-bone"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
