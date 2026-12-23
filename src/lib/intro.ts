import { useSyncExternalStore } from 'react'

// Welcome preloader state: the home hero waits for the fade before entering.
export const introPlays = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
let pending = introPlays
const listeners = new Set<() => void>()

export function finishIntro() {
  if (!pending) return
  pending = false
  listeners.forEach((fn) => fn())
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

/** True when the preloader has faded out, or when it does not play. */
export function useIntroDone() {
  return useSyncExternalStore(subscribe, () => !pending)
}
