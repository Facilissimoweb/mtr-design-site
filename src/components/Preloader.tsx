import { useEffect, useState } from 'react'

import SkeletonKeyPreloader from './ui/skeleton-key-preloader'

const SEEN_KEY = 'mtr:preloader-seen'

/**
 * Full-screen Skeleton Key intro, in the studio's black and white.
 * It plays once per browser session and never for visitors who ask for
 * reduced motion. It does not wrap the page: it sits on top until it unlocks.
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
    return () => {
      root.style.overflow = previous
    }
  }, [show])

  const finish = () => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // Ignore: the intro just plays again on the next load.
    }
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed inset-0 z-[300]">
      <SkeletonKeyPreloader
        greeting="benvenuta su"
        word="mtrdesign"
        tags={['#mtr', '#design', '#web', '#codice']}
        name="M. Teresa Rogani"
        aboutLabel="mtr /"
        about={['web developer', 'siti e identità visiva', 'a Macerata.']}
        links={['mtrdesign.me', 'Macerata']}
        signature="mtrdesign"
        paper="#ffffff"
        ink="#0a0a0a"
        durationMs={1600}
        onComplete={finish}
      />
    </div>
  )
}
