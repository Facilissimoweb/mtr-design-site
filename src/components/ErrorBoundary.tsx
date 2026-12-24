import { Component, type ErrorInfo, type ReactNode } from 'react'

import { isEn } from '../lib/i18n'

/** Catches render errors (including failed lazy chunks) and shows a recovery screen. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Render error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="font-display text-2xl">{isEn ? 'Something went wrong' : 'Qualcosa è andato storto'}</p>
          <p className="max-w-md text-[15px] text-muted">
            {isEn ? 'The page could not be displayed. Try reloading.' : 'La pagina non è stata visualizzata. Prova a ricaricare.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-paper"
          >
            {isEn ? 'Reload' : 'Ricarica'}
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
