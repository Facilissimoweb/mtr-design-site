import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type TagTone = 'signal' | 'outline' | 'ink' | 'flare' | 'glass' | 'mist'

const tagTones: Record<TagTone, string> = {
  signal: 'bg-signal text-ink border-signal',
  outline: 'border-ink text-ink bg-paper',
  ink: 'bg-ink text-paper border-ink',
  flare: 'bg-flare text-ink border-flare',
  glass: 'bg-white/12 text-white border-white/20 backdrop-blur',
  mist: 'bg-mist text-ink border-mist',
}

/** Small pill label ("Prima le persone", "Umanesimo Digitale"). */
export function Tag({ tone = 'outline', className, children, size = 'md', wrap = false }: { tone?: TagTone; className?: string; children: ReactNode; size?: 'sm' | 'md'; wrap?: boolean }) {
  const height = wrap ? (size === 'md' ? 'min-h-8 py-1' : 'min-h-6 py-1') : (size === 'md' ? 'h-8' : 'h-6')
  return (
    <span className={cx('round inline-flex items-center gap-1.5 rounded-full border font-medium', wrap ? 'whitespace-normal break-words' : 'whitespace-nowrap', height, size === 'md' ? 'px-3.5 text-[13px]' : 'px-2.5 text-[11px]', tagTones[tone], className)}>
      {children}
    </span>
  )
}