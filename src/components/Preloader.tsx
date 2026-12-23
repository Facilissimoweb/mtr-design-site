import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { AnimatedText } from './ui/animated-shiny-text'

const SEEN_KEY = 'mtr:preloader-seen'
const INTRO_MS = 1700
const FADE_MS = 450

/**
 * Welcome screen on first visit: the studio name and a shiny "Benvenuti".
 * It plays once per browser session and never with reduced motion.
 */
export function Preloader() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return
    } catch {
      // Storage can be blocked in private mode; play the intro anyway.
    }
    setShow(true)
  }, [])

  useEffect(() => {
    if (!show) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    const leave = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        // Ignore: the intro just plays again on the next load.
      }
      setShow(false)
    }, INTRO_MS)
    return () => {
      window.clearTimeout(leave)
      root.style.overflow = previous
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center gap-3 bg-paper"
          exit={{ opacity: 0, transition: { duration: FADE_MS / 1000, ease: 'easeIn' } }}
        >
          <p className="label-track text-muted">MTR. Design</p>
          <AnimatedText
            text="Benvenuti"
            gradientColors="linear-gradient(90deg, #0a0a0a 35%, #b5b5b2 50%, #0a0a0a 65%)"
            gradientAnimationDuration={1.1}
            className="py-0"
            textClassName="font-display text-[clamp(3rem,11vw,8.5rem)] leading-none tracking-[-0.05em]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
