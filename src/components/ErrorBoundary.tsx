import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  onReset?: () => void
}

interface State {
  hasError: boolean
  message: string | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: null }

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : String(error),
    }
  }

  componentDidCatch(error: unknown) {
    console.error('[ErrorBoundary] 렌더링 중 에러를 캐치했습니다:', error)
  }

  handleReset = () => {
    this.setState({ hasError: false, message: null })
    this.props.onReset?.()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          data-testid="error-boundary-fallback"
          className="rounded-md border border-red-300 bg-red-50 p-4 text-sm dark:border-red-800 dark:bg-red-950/30"
        >
          <p className="font-semibold text-red-700 dark:text-red-300">
            문제가 발생했습니다
          </p>
          <p className="mt-1 font-mono text-xs text-red-600 dark:text-red-400">
            {this.state.message}
          </p>
          <button
            type="button"
            data-testid="error-boundary-reset"
            onClick={this.handleReset}
            className="mt-3 rounded-md border border-red-300 px-3 py-1.5 text-xs text-red-700 dark:border-red-700 dark:text-red-300"
          >
            다시 시도
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
