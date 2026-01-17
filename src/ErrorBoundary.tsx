// ErrorBoundary.tsx - Catches bad agent writes gracefully
import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Agent write caused error:', error, errorInfo);
    // Could send to monitoring service
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <h2 className="text-red-400 font-medium">Something went wrong</h2>
          <p className="text-sm text-gray-400 mt-1">
            The agent may have written invalid code.
            Jarvis will fix this automatically.
          </p>
          <pre className="mt-2 text-xs text-red-300 overflow-auto">
            {this.state.error?.message}
          </pre>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-3 px-3 py-1 bg-red-500/20 text-red-400 rounded text-sm"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Usage in App.tsx:
// <ErrorBoundary>
//   <DynamicComponent />
// </ErrorBoundary>
