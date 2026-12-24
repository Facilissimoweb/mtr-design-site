import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { PROTOTYPES } from '../data/prototypes'
import { isEn } from '../lib/i18n'
import { BracketExternal, BracketLink } from './BracketLink'

type ProjectRef = {
  slug: string
  name: string
  href?: string
  prototypeSlug?: string
}

type Props = {
  project: ProjectRef
  /** Stile a parentesi ({ ... }) come le etichette del sito. */
  bracket?: boolean
  tone?: 'ink' | 'light'
  force?: 'hover' | 'focus'
  className?: string
  /** Contenuto personalizzato. Se assente: "Scheda progetto" / "Vedi il progetto" / "Parliamone". */
  children?: ReactNode
}

/**
 * Link di un progetto del sito. Un solo punto decide la destinazione:
 * scheda del prototipo (/prototipi/[slug]) → sito live esterno → contatti.
 */
export function ProjectLink({ project, bracket = false, tone = 'ink', force, className, children }: Props) {
  const prototype = PROTOTYPES.find((p) => p.slug === (project.prototypeSlug ?? project.slug))
  const externalHref = prototype ? undefined : project.href
  const label = prototype ? (isEn ? `Open the project page of ${project.name}` : `Apri la scheda di ${project.name}`) : externalHref ? (isEn ? `Open the site ${project.name}` : `Apri il sito ${project.name}`) : (isEn ? `Let's talk about ${project.name}` : `Parliamone di ${project.name}`)
  const content = children ?? (prototype ? (isEn ? 'Project page' : 'Scheda progetto') : externalHref ? (isEn ? 'View project' : 'Vedi il progetto') : (isEn ? "Let's talk" : 'Parliamone'))

  if (externalHref) {
    return bracket ? (
      <BracketExternal href={externalHref} tone={tone} className={className} aria-label={label}>
        {content}
      </BracketExternal>
    ) : (
      <a href={externalHref} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className={className} aria-label={label}>
        {content}
      </a>
    )
  }

  const to = prototype ? `/prototipi/${prototype.slug}` : '/contatti'
  return bracket ? (
    <BracketLink to={to} tone={tone} force={force} className={className} aria-label={label}>
      {content}
    </BracketLink>
  ) : (
    <Link to={to} className={className} aria-label={label}>
      {content}
    </Link>
  )
}
