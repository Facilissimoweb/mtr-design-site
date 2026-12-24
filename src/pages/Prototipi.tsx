import { useState } from 'react'

import { BracketLabel } from '../components/BracketLink'
import { PrototypeCard } from '../components/PrototypeCard'
import { PROTOTYPES, PROTOTYPES_PAGE } from '../data/prototypes'
import { cx } from '../lib/cx'
import { isEn } from '../lib/i18n'
import { pad2 } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Prototipi() {
  useDocumentTitle(PROTOTYPES_PAGE.title, PROTOTYPES_PAGE.metaDescription)
  const allLabel = PROTOTYPES_PAGE.allLabel
  const [filter, setFilter] = useState<string>(allLabel)

  // Filtri derivati dai dati: un nuovo oggetto in prototypes.ts aggiunge da solo le sue voci.
  const filters = [allLabel, ...Array.from(new Set(PROTOTYPES.map((p) => p.status)))]
  const visible = filter === allLabel ? PROTOTYPES : PROTOTYPES.filter((p) => p.status === filter)
  const count = (status: string) => (status === allLabel ? PROTOTYPES.length : PROTOTYPES.filter((p) => p.status === status).length)

  return (
    <>
      <header className="container-page border-b border-line pt-14 pb-14 md:pt-20 md:pb-20">
        <BracketLabel>{PROTOTYPES_PAGE.eyebrow}</BracketLabel>
        <h1 className="mt-8 font-display text-[clamp(2.4rem,1.4rem+5vw,6rem)] text-balance wrap-anywhere">{PROTOTYPES_PAGE.title}</h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted text-pretty">{PROTOTYPES_PAGE.intro}</p>
      </header>

      <section aria-label={isEn ? 'Prototypes list' : 'Elenco prototipi'} className="container-page py-12 md:py-16">
        <div className="flex flex-wrap items-center gap-2">
          <span className="label-track mr-2 text-muted">{PROTOTYPES_PAGE.filterLabel}</span>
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
                {s === allLabel ? PROTOTYPES_PAGE.allLabel : s}
                <span className={cx('tabular-nums', active ? 'text-paper/70' : 'text-muted')}>{count(s)}</span>
              </button>
            )
          })}
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug} className="min-w-0">
              <PrototypeCard prototype={p} index={pad2(PROTOTYPES.indexOf(p) + 1)} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
