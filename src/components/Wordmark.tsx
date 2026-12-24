import { Link } from 'react-router'

import { SITE } from '../content'
import { isEn } from '../lib/i18n'
import { cx } from '../lib/cx'

/** The plinth glyph (a block on a base) and the studio name. */
export function Wordmark({ tone = 'ink', className, size = 'md' }: { tone?: 'ink' | 'light'; className?: string; size?: 'md' | 'lg' }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, ${isEn ? 'back to home' : 'torna alla home'}`}
      className={cx('inline-flex min-h-10 shrink-0 items-center gap-2.5 whitespace-nowrap font-display tracking-[-0.03em]', size === 'md' ? 'text-[19px]' : 'text-[clamp(1.4rem,1.2rem+1vw,1.75rem)]', tone === 'ink' ? 'text-ink' : 'on-dark text-white', className)}
    >
      <svg viewBox="0 0 24 24" aria-hidden className={size === 'md' ? 'size-5' : 'size-7'}>
        <rect x="7" y="3" width="10" height="13" fill="currentColor" />
        <rect x="2" y="18" width="20" height="3" fill="currentColor" />
      </svg>
      <span className="normal-case">{SITE.name}</span>
    </Link>
  )
}
