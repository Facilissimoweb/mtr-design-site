import { useState } from 'react'

import { BracketLabel } from './BracketLink'
import { PrototypeCard } from './PrototypeCard'
import { cx } from '../lib/cx'
import { pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import type { Prototype } from '../data/prototypes'

type Page = {
  eyebrow: string
  title: string
  intro: string
  metaDescription: string
  filterLabel: string
  allLabel: string
}

export function ShowcaseList({
  items,
  page,
  basePath,
  ariaLabel,
}: {
  items: Prototype[]
  page: Page
  basePath: string
  ariaLabel: string
}) {
  useDocumentTitle(page.title, page.metaDescription)
  const allLabel = page.allLabel
  const [filter, setFilter] = useState<string>(allLabel)

  const filters = [allLabel, ...Array.from(new Set(items.map((p) => p.status)))]
  const visible = filter === allLabel ? items : items.filter((p) => p.status === filter)
  const count = (status: string) =>
    status === allLabel ? items.length : items.filter((p) => p.status === status).length

  return (
    <>
      <header className="container-page border-b border-line pt-14 pb-14 md:pt-20 md:pb-20">
        <BracketLabel>{page.eyebrow}</BracketLabel>
        <h1 className="mt-8 font-display text-[clamp(2.4rem,1.4rem+5vw,6rem)] text-balance wrap-anywhere">{page.title}</h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted text-pretty">{page.intro}</p>
      </header>

      <section aria-label={ariaLabel} className="container-page py-12 md:py-16">
        <div className="flex flex-wrap items-center gap-2">
          <span className="label-track mr-2 text-muted">{page.filterLabel}</span>
          {filters.map((s) => {
            const active = filter === s
            return (
              <button
                key={s}
                type="button"
                onClick={() => setFilter(s)}
                aria-pressed={active}
                className={cx(
                  'round inline-flex min-h-9 max-w-full shrink-0 items-center gap-2 rounded-full border px-4 py-1 text-[13px] font-medium transition-colors duration-[var(--duration-fast)]',
                  active ? 'border-ink bg-ink text-paper' : 'border-line-strong text-ink hover:border-ink',
                )}
              >
                {s === allLabel ? page.allLabel : s}
                <span className={cx('tabular-nums', active ? 'text-paper/70' : 'text-muted')}>{count(s)}</span>
              </button>
            )
          })}
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug} className="min-w-0">
              <PrototypeCard prototype={p} index={pad2(items.indexOf(p) + 1)} basePath={basePath} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
