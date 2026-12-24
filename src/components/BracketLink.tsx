import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

/** The signature label: `{  EXPLORE  }`. Braces spread on hover. */
function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover/br:-translate-x-1.5 group-focus-visible/br:-translate-x-1.5 group-data-[force=hover]/br:-translate-x-1.5">
        {'{'}
      </span>
      <span className="label-track min-w-0">{children}</span>
      <span aria-hidden className="transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-soft)] group-hover/br:translate-x-1.5 group-focus-visible/br:translate-x-1.5 group-data-[force=hover]/br:translate-x-1.5">
        {'}'}
      </span>
    </>
  )
}

const cls = (tone: 'ink' | 'light', className?: string) =>
  cx(
    'group/br inline-flex min-h-10 max-w-full items-center gap-2.5 text-[15px] font-medium transition-colors duration-[var(--duration-fast)] disabled:pointer-events-none disabled:opacity-40 data-[force=focus]:outline-2 data-[force=focus]:outline-offset-3 sm:gap-6',
    tone === 'ink' ? 'text-ink data-[force=focus]:outline-ink' : 'on-dark text-white data-[force=focus]:outline-signal',
    className,
  )

export function BracketLink({ tone = 'ink', force, className, children, ...rest }: LinkProps & { tone?: 'ink' | 'light'; force?: 'hover' | 'focus' }) {
  return (
    <Link data-force={force} className={cls(tone, className)} {...rest}>
      <Inner>{children}</Inner>
    </Link>
  )
}

/** Same bracket link, for external addresses. */
export function BracketExternal({ tone = 'ink', className, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { tone?: 'ink' | 'light' }) {
  return (
    <a className={cls(tone, className)} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" {...rest}>
      <Inner>{children}</Inner>
    </a>
  )
}

/** Non-interactive bracket label for section eyebrows. */
export function BracketLabel({ children, tone = 'ink', className, as: Tag = 'p' }: { children: ReactNode; tone?: 'ink' | 'light'; className?: string; as?: 'p' | 'h2' | 'span' }) {
  return (
    <Tag className={cx('inline-flex max-w-full items-center gap-2.5 text-[15px] font-medium sm:gap-6', tone === 'ink' ? 'text-ink' : 'text-white', className)}>
      <span aria-hidden className="shrink-0">{'{'}</span>
      <span className="label-track min-w-0">{children}</span>
      <span aria-hidden className="shrink-0">{'}'}</span>
    </Tag>
  )
}
