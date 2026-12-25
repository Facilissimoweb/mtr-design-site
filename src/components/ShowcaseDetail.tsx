import { ArrowLeft, ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'

import { BracketLink } from './BracketLink'
import { buttonClass } from './Button'
import { Tag } from './Chip'
import { SectionHeading } from './PageHeader'
import { Photo } from './Photo'
import { PROTOTYPE_STATUS_TONE } from './PrototypeCard'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from '../pages/NotFound'
import type { Prototype } from '../data/prototypes'

function InfoBox({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
      <h3 className="label-track text-muted wrap-anywhere">{label}</h3>
      <div className="mt-3 text-[16px] leading-relaxed">{children}</div>
    </div>
  )
}

function DotList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 text-[16px] leading-relaxed">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-3">
          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
          {it}
        </li>
      ))}
    </ul>
  )
}

export function ShowcaseDetail({
  items,
  basePath,
  listLabel,
  kindSuffix,
  realAppNote,
}: {
  items: Prototype[]
  basePath: string
  listLabel: string
  kindSuffix: string
  realAppNote?: boolean
}) {
  const { slug } = useParams()
  const item = items.find((p) => p.slug === slug)
  useDocumentTitle(item ? `${item.title} · ${listLabel}` : (isEn ? `${listLabel} not found` : `${listLabel} non trovata`), item?.summary)

  if (!item) return <NotFound />
  const p = item

  return (
    <article>
      <header className="container-page pt-10 pb-10 md:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <li>
              <Link to={basePath} className="link-underline inline-flex min-h-10 items-center gap-2 hover:text-ink">
                <ArrowLeft className="size-4" aria-hidden /> {listLabel}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="min-w-0 text-ink wrap-anywhere">
              {p.title}
            </li>
          </ol>
        </nav>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Tag tone={PROTOTYPE_STATUS_TONE[p.status]} size="sm">
            {p.status}
          </Tag>
          <Tag tone="outline" size="sm">
            {p.category}
          </Tag>
          {p.isPlaceholder && (
            <Tag tone="ink" size="sm">
              {isEn ? 'Draft / Placeholder' : 'Bozza / Placeholder'}
            </Tag>
          )}
          <span className="text-[13px] text-muted tabular-nums">{p.year} · {kindSuffix}</span>
        </div>
        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.35rem,1.4rem+5vw,5.5rem)] leading-[0.9] text-balance wrap-anywhere">{p.title}</h1>
        <p className="mt-6 max-w-2xl text-[clamp(1.15rem,1rem+0.5vw,1.45rem)] leading-snug text-muted text-pretty">{p.tagline}</p>
        {p.isPlaceholder && (
          <p className="mt-6 max-w-2xl rounded-[var(--radius-sm)] bg-mist p-4 text-[15px] leading-relaxed text-muted">
            {isEn ? 'This is a placeholder entry: the project is a draft and the content will be replaced.' : 'Questa è una voce segnaposto: il progetto è una bozza e i contenuti verranno sostituiti.'}
          </p>
        )}
        {realAppNote && (
          <p className="mt-6 max-w-2xl rounded-[var(--radius-sm)] bg-mist p-4 text-[15px] leading-relaxed text-muted">
            {isEn ? 'This is a real, published app that works in production.' : 'Questa è un’app reale, pubblicata e funzionante in produzione.'}
          </p>
        )}
      </header>

      <div className="container-page">
        <Photo photo={p.coverImage} alt="" className="aspect-[16/9] rounded-[var(--radius-lg)] md:aspect-[21/9]" />
      </div>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <aside className="flex min-w-0 flex-col items-start gap-4 lg:sticky lg:top-24 lg:self-start">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className={buttonClass('outline', 'md')}>
              <span>{isEn ? 'Open live' : 'Apri live'}</span>
              <ExternalLink className="size-4" aria-hidden />
            </a>
          )}
          <BracketLink to={basePath}>{isEn ? `Back to ${listLabel.toLowerCase()}` : `Torna a ${listLabel}`}</BracketLink>
        </aside>

        <div className="flex min-w-0 flex-col gap-16">
          <section aria-labelledby="cosa-fa">
            <SectionHeading id="cosa-fa" eyebrow={isEn ? 'What it does' : 'Cosa fa'} title={isEn ? 'In brief.' : 'In breve.'} />
            <p className="mt-8 max-w-2xl text-[18px] leading-[1.7] text-ink-2">{p.summary}</p>
            <div className="mt-8 max-w-2xl">
              <InfoBox label={isEn ? 'Target audience' : 'A chi è rivolto'}>{p.targetAudience}</InfoBox>
            </div>
          </section>

          <section aria-labelledby="studio-progetto">
            <SectionHeading id="studio-progetto" eyebrow={isEn ? 'Project study' : 'Studio del progetto'} title={isEn ? 'Choices and challenges.' : 'Scelte e sfide.'} />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <InfoBox label={isEn ? 'The challenge' : 'La sfida'}>{p.problemAndApproach.problem}</InfoBox>
              <InfoBox label={isEn ? 'The approach' : 'L’approccio'}>{p.problemAndApproach.approach}</InfoBox>
            </div>
            <h3 className="label-track mt-10 text-muted">{isEn ? 'Key features' : 'Funzionalità chiave'}</h3>
            <div className="mt-4">
              <DotList items={p.keyFeatures} />
            </div>
          </section>

          <section aria-labelledby="palette-cromatica">
            <SectionHeading id="palette-cromatica" eyebrow={isEn ? 'Colour palette' : 'Palette cromatica'} title={isEn ? 'Colours and roles.' : 'Colori e ruoli.'} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.colorPalette.map((c) => (
                <li key={`${c.role}-${c.hex}`} className="flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-md)] ring-1 ring-line">
                  <span aria-hidden className="h-24 w-full border-b border-line" style={{ backgroundColor: c.hex }} />
                  <span className="flex flex-col gap-0.5 p-4">
                    <span className="label-track text-muted">{c.role}</span>
                    <span className="mt-2 font-medium">{c.name}</span>
                    <span className="text-[14px] text-muted uppercase tabular-nums">{c.hex}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="tipografia">
            <SectionHeading id="tipografia" eyebrow={isEn ? 'Typography' : 'Tipografia'} title={isEn ? 'Typefaces.' : 'Caratteri.'} />
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="min-w-0 rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
                <dt className="label-track text-muted">{isEn ? 'Primary' : 'Primario'}</dt>
                <dd className="mt-3 font-display text-[clamp(1.4rem,1.2rem+1vw,1.75rem)] normal-case tracking-[-0.035em] wrap-anywhere">{p.typography.primary}</dd>
              </div>
              {p.typography.secondary && (
                <div className="min-w-0 rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
                  <dt className="label-track text-muted">{isEn ? 'Secondary' : 'Secondario'}</dt>
                  <dd className="mt-3 font-display text-[clamp(1.4rem,1.2rem+1vw,1.75rem)] normal-case tracking-[-0.035em] wrap-anywhere">{p.typography.secondary}</dd>
                </div>
              )}
            </dl>
            {p.typography.note && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{p.typography.note}</p>}
            {p.typography.scale?.length ? (
              <dl className="mt-8 divide-y divide-line border-y border-line">
                {p.typography.scale.map((s) => (
                  <div key={s.role} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                    <dt className="text-[15px] font-medium">{s.role}</dt>
                    <dd className="text-[15px] leading-relaxed text-muted">{s.spec}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>

          {p.designDetails?.length ? (
            <section aria-labelledby="componenti-layout">
              <SectionHeading id="componenti-layout" eyebrow={isEn ? 'Components, shapes and layout' : 'Componenti, forme e layout'} title={isEn ? 'Visual system.' : 'Sistema visivo.'} />
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {p.designDetails.map((group) => (
                  <InfoBox key={group.label} label={group.label}>
                    <DotList items={group.items} />
                  </InfoBox>
                ))}
              </div>
            </section>
          ) : null}

          <section aria-labelledby="dati-tecnici">
            <SectionHeading id="dati-tecnici" eyebrow={isEn ? 'Technical data' : 'Dati tecnici'} title={isEn ? 'Stack and architecture.' : 'Stack e architettura.'} />
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {p.techStack.map((area) => (
                <div key={area.label} className="grid gap-3 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="label-track text-muted sm:pt-1">{area.label}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {area.items.map((it) => (
                      <Tag key={it} tone="mist" size="sm">
                        {it}
                      </Tag>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            {p.seoAndAccessibility && (
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {p.seoAndAccessibility.seo?.length ? (
                  <InfoBox label="SEO">
                    <DotList items={p.seoAndAccessibility.seo} />
                  </InfoBox>
                ) : null}
                {p.seoAndAccessibility.accessibility?.length ? (
                  <InfoBox label={isEn ? 'Accessibility' : 'Accessibilità'}>
                    <DotList items={p.seoAndAccessibility.accessibility} />
                  </InfoBox>
                ) : null}
              </div>
            )}
          </section>

          <section aria-labelledby="messa-online">
            <SectionHeading id="messa-online" eyebrow={isEn ? 'Publishing / deploy' : 'Messa online / deploy'} title={isEn ? 'Environment and notes.' : 'Ambiente e note.'} />
            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.deployment.environment && (
                <div className="min-w-0 rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
                  <dt className="label-track text-muted">{isEn ? 'Environment' : 'Ambiente'}</dt>
                  <dd className="mt-3 text-[16px] leading-relaxed">{p.deployment.environment}</dd>
                </div>
              )}
              <div className="min-w-0 rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
                <dt className="label-track text-muted wrap-anywhere">{isEn ? 'Platform / hosting' : 'Piattaforma / hosting'}</dt>
                <dd className="mt-3 text-[16px] leading-relaxed">{p.deployment.platform}</dd>
              </div>
              {p.deployment.cicd && (
                <div className="min-w-0 rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
                  <dt className="label-track text-muted">CI/CD</dt>
                  <dd className="mt-3 text-[16px] leading-relaxed">{p.deployment.cicd}</dd>
                </div>
              )}
            </dl>
            {p.deployment.notes?.length ? (
              <div className="mt-6 max-w-2xl">
                <InfoBox label={isEn ? 'Operational notes' : 'Note operative'}>
                  <DotList items={p.deployment.notes} />
                </InfoBox>
              </div>
            ) : null}
          </section>

          {p.gallery.length > 0 && (
            <section aria-labelledby="galleria">
              <SectionHeading id="galleria" eyebrow={isEn ? 'Gallery' : 'Galleria'} title={isEn ? 'Images.' : 'Immagini.'} />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {p.gallery.map((g, i) => (
                  <Photo key={`${g}-${i}`} photo={g} className="aspect-[16/9] rounded-[var(--radius-md)]" />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  )
}
