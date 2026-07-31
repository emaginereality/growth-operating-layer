import { Component, type ReactNode } from "react";

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto max-w-xl rounded-xl border border-danger-600/30 bg-white p-6 shadow-sm">
          <h1 className="text-base font-semibold text-danger-700">
            Something went wrong rendering this screen
          </h1>
          <p className="mt-2 text-sm text-navy-700">
            This is a prototype error screen. Please share the message below so it can be fixed.
          </p>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-lg bg-navy-50 p-3 text-xs text-navy-800">
            {this.state.error.stack ?? this.state.error.message}
          </pre>
          <a href="/" className="mt-4 inline-block text-sm font-medium text-navy-600 underline">
            Back to Command Center
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
