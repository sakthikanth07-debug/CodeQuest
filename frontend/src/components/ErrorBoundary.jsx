import { Component } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

class ErrorBoundary extends Component {
  state = {
    hasError: false
  }

  static getDerivedStateFromError() {
    return {
      hasError: true
    }
  }

  componentDidCatch(error, info) {
    console.error('CodeQuest Error:', error)
    console.error('Error Details:', info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#090a0d] bg-grid-pattern p-6 text-zinc-100">
          <div className="w-full max-w-md rounded-xl cq-surface p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-400">
              <AlertTriangle className="h-6 w-6" />
            </div>

            <h1 className="text-xl font-semibold text-white mb-2">
              Oops!
            </h1>

            <p className="text-sm text-zinc-300">
              Something went wrong in CodeQuest.
            </p>

            <p className="text-xs text-zinc-400 mt-1.5">
              Please refresh the page and try again.
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Reload Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
