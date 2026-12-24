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
export function Tag({ tone = 'outline', className, children, size = 'md' }: { tone?: TagTone; className?: string; children: ReactNode; size?: 'sm' | 'md' }) {
  return (
    <span className={cx('round inline-flex max-w-full items-center gap-1.5 rounded-full border font-medium leading-snug wrap-anywhere', size === 'md' ? 'min-h-8 px-3.5 py-1.5 text-[13px]' : 'min-h-6 px-2.5 py-1 text-[11px]', tagTones[tone], className)}>
      {children}
    </span>
  )
}
