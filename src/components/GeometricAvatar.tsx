import { cx } from '../lib/cx'

const TONES = [
  { bg: 'bg-mist', fg: 'text-ink' },
  { bg: 'bg-ink', fg: 'text-signal' },
  { bg: 'bg-concrete', fg: 'text-paper' },
] as const

/** A simple concentric-ring mark used in place of the old person photos. */
export function GeometricAvatar({
  tone = 0,
  size = 48,
  className,
}: {
  tone?: number
  size?: number
  className?: string
}) {
  const t = TONES[((tone % TONES.length) + TONES.length) % TONES.length]
  return (
    <span
      className={cx('round flex shrink-0 items-center justify-center overflow-hidden rounded-full', t.bg, t.fg, className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 48 48" className="size-[58%]" aria-hidden>
        <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="24" cy="24" r="4" fill="currentColor" />
      </svg>
    </span>
  )
}