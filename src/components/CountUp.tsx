import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { formatNumber } from '../lib/format'
import { useReducedMotion } from '../lib/useReducedMotion'

/** Counts from 0 to `value` the first time it scrolls into view (or when `value` changes). */
export function CountUp({ value, duration = 1.4, className }: { value: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(reduced ? value : 0)
  const [force, setForce] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => {
      if (force || inView) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      if (rect.top < vh && rect.bottom > 0) setForce(true)
    }
    const onVis = () => {
      if (document.visibilityState === 'visible') check()
    }
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) check()
    }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pageshow', onPageShow)
    check()
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [inView, force])

  const active = inView || force

  useEffect(() => {
    if (!active) return
    if (reduced) {
      setShown(value)
      return
    }
    const controls = animate(0, value, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setShown(v) })
    return () => controls.stop()
  }, [active, value, duration, reduced])

  const decimals = Number.isInteger(value) ? 0 : 1
  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{formatNumber(Number(shown.toFixed(decimals)))}</span>
      <span className="sr-only">{formatNumber(value)}</span>
    </span>
  )
}
