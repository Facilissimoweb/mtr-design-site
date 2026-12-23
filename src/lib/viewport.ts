// Mobile browsers can keep a stale viewport after a back navigation or after
// returning from the background / bfcache. The page can fall back to the wide
// desktop viewport (~980px), keep a zoomed-out scale, or keep a horizontal
// overflow. It then looks small even when innerWidth looks plausible.
// On every return we reset the viewport meta, then check the result on mobile.

const VIEWPORT_CONTENT = 'width=device-width, initial-scale=1, minimum-scale=1'
const FLAT_VIEWPORT_CONTENT = `${VIEWPORT_CONTENT}, maximum-scale=1`
const RETRY_DELAY_MS = 140
const RELOAD_GUARD_MS = 30_000
const RELOAD_KEY = 'mtr:viewport-reload'

function viewportMeta() {
  return document.querySelector<HTMLMetaElement>('meta[name="viewport"]')
}

function maxScreenWidth() {
  const { width, height } = window.screen
  return Math.max(width || 0, height || 0)
}

function isMobileDevice() {
  const minScreenWidth = Math.min(window.screen.width || Infinity, window.screen.height || Infinity)
  return window.matchMedia('(pointer: coarse)').matches || minScreenWidth <= 820
}

function isWideLayout() {
  const maxWidth = maxScreenWidth()
  if (maxWidth <= 0) return false
  return window.innerWidth > maxWidth * 1.1 || document.documentElement.clientWidth > maxWidth * 1.1
}

function isScaleTooSmall() {
  const viewport = window.visualViewport
  return !!viewport && viewport.scale < 0.98
}

function hasHorizontalOverflow() {
  const root = document.documentElement
  return root.scrollWidth > root.clientWidth + 1 || window.scrollX !== 0
}

function needsReset() {
  return isWideLayout() || isScaleTooSmall() || hasHorizontalOverflow()
}

function isStillBroken() {
  return isWideLayout() || isScaleTooSmall()
}

function navigationType() {
  try {
    const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    return entry?.type ?? ''
  } catch {
    return ''
  }
}

function applyReset() {
  const meta = viewportMeta()
  if (meta) {
    // Replace the tag with a flat scale so the browser re-reads the viewport,
    // then restore the responsive content after the layout has updated.
    const flat = meta.cloneNode(false) as HTMLMetaElement
    flat.setAttribute('content', FLAT_VIEWPORT_CONTENT)
    meta.replaceWith(flat)
    void document.documentElement.offsetWidth
    const restore = () => {
      const current = viewportMeta()
      if (current) current.setAttribute('content', VIEWPORT_CONTENT)
    }
    window.requestAnimationFrame(() => {
      restore()
      window.setTimeout(restore, RETRY_DELAY_MS)
    })
  }
  if (window.scrollX !== 0) window.scrollTo(0, window.scrollY)
}

function reloadOnce() {
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) || 0)
    if (Date.now() - last < RELOAD_GUARD_MS) return
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
  } catch {
    return
  }
  window.location.reload()
}

let generation = 0

function resetAndVerify() {
  const current = ++generation
  applyReset()
  // Practical mobile check: after the reset, make sure the layout and scale
  // are really back. Retry once, then reload once as a last resort.
  if (!isMobileDevice()) return
  window.setTimeout(() => {
    if (current !== generation || !isMobileDevice() || !isStillBroken()) return
    applyReset()
    window.setTimeout(() => {
      if (current !== generation || !isStillBroken()) return
      reloadOnce()
    }, RETRY_DELAY_MS)
  }, RETRY_DELAY_MS)
}

let scheduled = false

function scheduleReset() {
  if (scheduled) return
  scheduled = true
  window.setTimeout(() => {
    scheduled = false
    resetAndVerify()
  }, 0)
}

export function installViewportGuard() {
  // bfcache restores and pages reached with back/forward navigation.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted || navigationType() === 'back_forward') scheduleReset()
    else if (needsReset()) scheduleReset()
  })

  // SPA history navigation: no pageshow event fires.
  window.addEventListener('popstate', scheduleReset)

  // Mobile browsers can also change the viewport while the page is hidden.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && needsReset()) scheduleReset()
  })
}
