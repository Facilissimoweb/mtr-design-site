import { Link } from 'react-router'

import { PHOTOS, SITE } from '../content'
import { isEn } from '../lib/i18n'
import { cx } from '../lib/cx'

/** The MTR Design logo and the studio name. */
export function Wordmark({ tone = 'ink', className, size = 'md' }: { tone?: 'ink' | 'light'; className?: string; size?: 'md' | 'lg' }) {
  return (
    <Link
      to="/"
      aria-label={`${SITE.name}, ${isEn ? 'back to home' : 'torna alla home'}`}
      className={cx('inline-flex min-h-10 shrink-0 items-center gap-2.5 whitespace-nowrap font-display tracking-[-0.03em]', size === 'md' ? 'text-[19px]' : 'text-[clamp(1.4rem,1.2rem+1vw,1.75rem)]', tone === 'ink' ? 'text-ink' : 'on-dark text-white', className)}
    >
      <img
        src={PHOTOS.logo.src}
        alt=""
        aria-hidden
        width={64}
        height={64}
        className={cx('shrink-0 rounded-[4px] object-cover', size === 'md' ? 'size-6' : 'size-8')}
      />
      <span className="normal-case">{SITE.name}</span>
    </Link>
  )
}
