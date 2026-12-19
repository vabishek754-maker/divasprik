import { Component, type ErrorInfo, type ReactNode } from 'react'
import { COMPANY } from '../../lib/constants'

const RELOAD_KEY = 'dvsk-page-reload'
const RELOAD_GAP = 15_000

const isLoadError = (e: unknown) =>
  e instanceof Error && /dynamically imported module|importing a module script|module script failed|preload CSS/i.test(e.message)

/** Reload once for a page file that failed to load; false if that was already tried moments ago. */
function reloadOnce() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(RELOAD_KEY) ?? 0) < RELOAD_GAP) return false
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
  } catch {
    return false
  }
  window.location.reload()
  return true
}

/**
 * Keeps one broken page from blanking the whole site. A page file that fails to
 * load (weak connection, or a new version just went live) is retried once with a
 * reload; anything else shows a message with working contact details.
 */
export class PageErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (isLoadError(error) && reloadOnce()) return
    console.error('Page failed to render', error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section role="alert" className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-32 pb-20">
        <h1 className="t-h1">This page did not load.</h1>
        <p className="t-lead mt-6 max-w-xl">
          Please try again. You can also reach us at{' '}
          <a href={`mailto:${COMPANY.email}`} className="font-semibold text-violet underline underline-offset-4">{COMPANY.email}</a> or{' '}
          <a href={COMPANY.phoneHref} className="font-semibold whitespace-nowrap text-violet underline underline-offset-4">{COMPANY.phoneDisplay}</a>.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="mt-9 h-12 rounded-full bg-magenta px-6 font-semibold text-white transition-colors hover:bg-violet">
          Try again
        </button>
      </section>
    )
  }
}
