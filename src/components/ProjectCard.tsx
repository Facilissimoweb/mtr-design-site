import { ArrowUpRight } from 'lucide-react'

import type { Project } from '../content'
import { isEn } from '../lib/i18n'
import { Tag } from './Chip'
import { Photo } from './Photo'
import { ProjectLink } from './ProjectLink'

/** Grid card: photo, index, name and category. Prototypes link to their internal detail page, other projects to the live site when available, otherwise to contact. */
export function ProjectCard({ project }: { project: Project }) {
  const linkClass = "inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
  return (
    <article className="group/card relative flex flex-col">
      <div className="relative overflow-hidden rounded-[var(--radius-md)]">
        <Photo
          photo={project.cover}
          alt=""
          className="aspect-[5/4] w-full"
          imgClassName="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover/card:scale-[1.04]"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Tag tone="ink" size="sm">
            {project.category}
          </Tag>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[12px] text-muted tabular-nums">
            {project.index} <span className="mx-1">/</span> MTR Design
          </p>
          <h3 className="mt-1 font-display text-[clamp(1.35rem,1.2rem+0.9vw,2rem)] wrap-anywhere">
            <ProjectLink project={project} className={linkClass}>
              {project.name}
            </ProjectLink>
          </h3>
          <p className="mt-1.5 text-sm text-muted">
            {project.category} <span className="mx-1">/</span> {isEn ? 'Selected project' : 'Progetto selezionato'}
          </p>
        </div>
        <span
          aria-hidden
          className="round mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors duration-[var(--duration-fast)] group-hover/card:border-ink group-hover/card:bg-ink group-hover/card:text-paper group-has-[a:focus-visible]/card:border-ink group-has-[a:focus-visible]/card:bg-ink group-has-[a:focus-visible]/card:text-paper"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <span aria-hidden className="pointer-events-none absolute -inset-2 rounded-[var(--radius-lg)] outline-2 outline-offset-0 outline-transparent group-has-[a:focus-visible]/card:outline-ink" />
    </article>
  )
}
