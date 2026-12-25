import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Prototype, PrototypeStatus } from '../data/prototypes'
import { isEn } from '../lib/i18n'
import { cx } from '../lib/cx'
import { Tag, type TagTone } from './Chip'
import { Photo } from './Photo'

export const PROTOTYPE_STATUS_TONE: Record<PrototypeStatus, TagTone> = {
  Online: 'signal',
  'In evoluzione': 'outline',
  Archiviato: 'mist',
  'In progress': 'outline',
  Archived: 'mist',
}

/** Card della griglia showcase. Porta alla scheda interna [basePath]/[slug]. */
export function PrototypeCard({ prototype, index, className, basePath = '/demo' }: { prototype: Prototype; index: string; className?: string; basePath?: string }) {
  const p = prototype
  const linkClass = "inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
  return (
    <article className={cx('group/card relative flex flex-col', className)}>
      <div className="relative overflow-hidden rounded-[var(--radius-md)]">
        <Photo
          photo={p.coverImage}
          alt=""
          className="aspect-[4/3] w-full"
          imgClassName="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover/card:scale-[1.04]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Tag tone={PROTOTYPE_STATUS_TONE[p.status]} size="sm">
            {p.status}
          </Tag>
          {p.isPlaceholder && (
            <Tag tone="ink" size="sm">
              {isEn ? 'Draft' : 'Bozza'}
            </Tag>
          )}
        </div>
      </div>
      <div className="mt-4 flex min-w-0 flex-1 flex-col">
        <p className="text-[12px] text-muted tabular-nums">
          {index} <span className="mx-1">/</span> {p.category} <span className="mx-1">/</span> {p.year}
        </p>
        <h2 className="mt-1 font-display text-[clamp(1.35rem,1.2rem+0.9vw,2rem)] wrap-anywhere">
          <Link to={`${basePath}/${p.slug}`} className={linkClass} aria-label={isEn ? `Open the page of ${p.title}` : `Apri la scheda di ${p.title}`}>
            {p.title}
          </Link>
        </h2>
        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{p.tagline}</p>
        <p className="mt-4 flex items-center gap-2 text-[13px] font-medium text-ink">
          {isEn ? 'Project page' : 'Scheda progetto'}
          <span
            aria-hidden
            className="round inline-flex size-8 items-center justify-center rounded-full border border-line-strong transition-colors duration-[var(--duration-fast)] group-hover/card:border-ink group-hover/card:bg-ink group-hover/card:text-paper group-has-[a:focus-visible]/card:border-ink group-has-[a:focus-visible]/card:bg-ink group-has-[a:focus-visible]/card:text-paper"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </p>
      </div>
      <span aria-hidden className="pointer-events-none absolute -inset-2 rounded-[var(--radius-lg)] outline-2 outline-offset-0 outline-transparent group-has-[a:focus-visible]/card:outline-ink" />
    </article>
  )
}
