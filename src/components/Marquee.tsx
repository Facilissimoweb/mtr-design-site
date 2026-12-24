import { Link } from 'react-router'

import { MARQUEE } from '../content'
import { cx } from '../lib/cx'
import { isEn } from '../lib/i18n'
import { Spark } from './Spark'

/** The black band of services with sparks between them. Pauses on hover and focus. */
export function Marquee({ items = MARQUEE, className }: { items?: readonly string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {[...items, ...items].map((t, i) => (
        <li key={`${t}-${i}`} className="flex items-center">
          <Link
            to="/servizi"
            tabIndex={hidden || i >= items.length ? -1 : undefined}
            className="on-dark inline-flex min-h-10 items-center px-6 text-[clamp(1rem,0.9rem+0.4vw,1.375rem)] tracking-[-0.02em] text-white transition-colors hover:text-signal focus-visible:text-signal"
          >
            {t}
          </Link>
          <Spark />
        </li>
      ))}
    </ul>
  )
  return (
    <nav aria-label={isEn ? 'Services' : 'Servizi'} className={cx('group/mq relative overflow-hidden bg-night py-2', className)}>
      <div className="flex w-max animate-marquee group-hover/mq:[animation-play-state:paused] group-focus-within/mq:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </nav>
  )
}
