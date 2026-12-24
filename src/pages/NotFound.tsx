import { ButtonArrow, ButtonLink } from '../components/Button'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { Photo } from '../components/Photo'
import { NOT_FOUND } from '../content'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle(isEn ? 'Page not found' : 'Pagina non trovata')
  return (
    <section className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="min-w-0">
        <BracketLabel>{NOT_FOUND.eyebrow}</BracketLabel>
        <h1 className="mt-8 font-display text-[clamp(2.4rem,1.4rem+6vw,7rem)] leading-[0.88] wrap-anywhere">
          <span className="block">{NOT_FOUND.title[0]}</span>
          <span className="block text-ash">{NOT_FOUND.title[1]}</span>
        </h1>
        <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted">{NOT_FOUND.body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ButtonLink to="/" iconRight={<ButtonArrow />}>
            {NOT_FOUND.home}
          </ButtonLink>
          <BracketLink to="/servizi">{NOT_FOUND.link}</BracketLink>
        </div>
      </div>
      <Photo photo="courtyard" grade className="aspect-[4/3] rounded-[var(--radius-lg)]" />
    </section>
  )
}
