import { motion, type HTMLMotionProps, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ delay = 0, y = 18, children, ...rest }: HTMLMotionProps<'div'> & { delay?: number; y?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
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

  const shown = inView || force

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
