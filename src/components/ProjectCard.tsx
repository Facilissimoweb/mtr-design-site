import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '../content'
import { cx } from '../lib/cx'
import { Tag } from './Chip'
import { Photo } from './Photo'

/** Grid card: photo, index, name and category. Links to the live site when available, otherwise to contact. */
export function ProjectCard({ project, size = 'md', force, className }: { project: Project; size?: 'md' | 'lg'; force?: 'hover' | 'focus'; className?: string }) {
  const linkClass = "inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
  return (
    <article data-force={force} className={cx('group/card relative flex flex-col', className)}>
      <div className="relative overflow-hidden rounded-[var(--radius-md)]">
        <Photo
          photo={project.cover}
          alt=""
          grade
          className={cx('w-full', size === 'lg' ? 'aspect-[4/3]' : 'aspect-[5/4]')}
          imgClassName="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover/card:scale-[1.04] group-data-[force=hover]/card:scale-[1.04]"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Tag tone="ink" size="sm">
            {project.category}
          </Tag>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] text-muted tabular-nums">
            {project.index} <span className="mx-1">/</span> MTR Design
          </p>
          <h3 className="mt-1 font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)]">
            {project.href ? (
              <a href={project.href} target="_blank" rel="noreferrer" className={linkClass} aria-label={`Apri il sito ${project.name}`}>
                {project.name}
              </a>
            ) : (
              <Link to="/contatti" className={linkClass} aria-label={`Parliamone di ${project.name}`}>
                {project.name}
              </Link>
            )}
          </h3>
          <p className="mt-1.5 text-sm text-muted">
            {project.category} <span className="mx-1">/</span> Progetto selezionato
          </p>
        </div>
        <span
          aria-hidden
          className="round mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors duration-[var(--duration-fast)] group-hover/card:border-ink group-hover/card:bg-ink group-hover/card:text-paper group-has-[a:focus-visible]/card:border-ink group-has-[a:focus-visible]/card:bg-ink group-has-[a:focus-visible]/card:text-paper group-data-[force=hover]/card:bg-ink group-data-[force=hover]/card:text-paper"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <span aria-hidden className="pointer-events-none absolute -inset-2 rounded-[var(--radius-lg)] outline-2 outline-offset-0 outline-transparent group-has-[a:focus-visible]/card:outline-ink group-data-[force=focus]/card:outline-ink" />
    </article>
  )
}
