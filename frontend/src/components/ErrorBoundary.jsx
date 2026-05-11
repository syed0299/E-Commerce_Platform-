import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen mesh-bg flex items-center justify-center p-4">
          <div className="card p-8 max-w-md w-full text-center border border-red-500/20 bg-slate-900/80">
            <h2 className="text-2xl font-bold text-white mb-4">Oops! Something went wrong.</h2>
            <p className="text-slate-400 mb-6 text-sm">
              We encountered an unexpected error while rendering this page.
            </p>
            <button 
              onClick={() => { this.setState({ hasError: false }); window.location.href = '/'; }}
              className="btn-primary w-full py-3 rounded-xl mb-3"
            >
              Go Home
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="btn-secondary w-full py-3 rounded-xl"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
