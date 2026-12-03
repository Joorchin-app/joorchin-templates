import { Component } from "react";
import { tl } from "@/site/lib/i18n";
class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("SkillForge error boundary:", error, info);
  }
  reset = () => this.setState({ error: null });
  render() {
    if (this.state.error) {
      return <div className="mx-auto my-16 max-w-lg rounded-3xl border-2 border-ink-100 bg-white p-10 text-center shadow-card">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-coral-100 text-2xl font-extrabold text-coral-700">!</div>
          <h2 className="mt-5 text-2xl font-extrabold text-ink-900">{this.props.fallbackTitle ?? tl("error.title")}</h2>
          <p className="mt-2 leading-relaxed text-ink-500">{tl("error.text")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
        type="button"
        onClick={this.reset}
        className="h-11 cursor-pointer rounded-full border-2 border-ink-200 bg-white px-5 font-bold text-ink-900 transition-colors hover:border-brand-400"
      >
              {tl("error.retry")}
            </button>
            <a href={import.meta.env.BASE_URL} onClick={this.reset} className="inline-flex h-11 items-center rounded-full bg-brand-500 px-5 font-bold text-ink-900 transition-colors hover:bg-brand-400">
              {tl("error.home")}
            </a>
          </div>
        </div>;
    }
    return this.props.children;
  }
}
export {
  ErrorBoundary
};
