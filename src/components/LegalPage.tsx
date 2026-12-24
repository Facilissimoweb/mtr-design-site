import type { ReactNode } from 'react'

import { BracketLabel } from './BracketLink'
import { PageHeader } from './PageHeader'

type Section = { heading: string; paragraphs: string[] }

/** Shared layout for privacy and cookie policies. */
export function LegalPage({ eyebrow, title, label, updated, sections, aside }: { eyebrow: string; title: [string, string]; label: string; updated: string; sections: Section[]; aside?: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <div className="container-page grid grid-cols-1 gap-10 py-16 lg:grid-cols-[1fr_2fr]">
        <aside className="flex min-w-0 flex-col items-start gap-4">
          <BracketLabel>{label}</BracketLabel>
          <p className="text-[13px] text-muted">{updated}</p>
          {aside}
        </aside>
        <div className="min-w-0 max-w-3xl">
          {sections.map((s, i) => (
            <section key={s.heading} className={i === 0 ? '' : 'mt-10 border-t border-line pt-8'}>
              <h2 className="font-display text-[clamp(1.35rem,1.2rem+0.8vw,2rem)] normal-case tracking-[-0.03em] wrap-anywhere">{s.heading}</h2>
              <div className="mt-4 flex flex-col gap-4 text-[16px] leading-relaxed text-muted sm:text-[17px]">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
