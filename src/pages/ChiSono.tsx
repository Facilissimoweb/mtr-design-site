import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { StatFigure } from '../components/StatFigure'
import { SITE, STUDIO } from '../content'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function ChiSono() {
  useDocumentTitle(isEn ? 'About & method' : 'Chi sono & Metodo', isEn ? 'The path and method of M. Teresa Rogani: listening, design and verification to create accessible, curated and easy-to-manage sites.' : 'Il percorso e il metodo di M. Teresa Rogani: ascolto, progettazione e verifica per creare siti accessibili, curati e facili da gestire.')
  return (
    <>
      <PageHeader eyebrow={STUDIO.eyebrow} title={STUDIO.title as [string, string]} intro={STUDIO.intro} />

      <section aria-labelledby="bio" className="container-page py-16">
        <div className="min-w-0">
          <BracketLabel as="h2">
            <span id="bio">{isEn ? 'About' : 'Chi sono'}</span>
          </BracketLabel>
          <h2 className="mt-6 font-display text-[clamp(2.1rem,1.4rem+3vw,4rem)] normal-case tracking-[-0.04em] wrap-anywhere">{STUDIO.bioTitle}</h2>
          <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-muted">
            {STUDIO.bio.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
          <div className="mt-8 rounded-[var(--radius-lg)] bg-mist p-5 sm:p-6">
            <p className="font-display text-[1.4rem] normal-case tracking-[-0.03em]">{STUDIO.education}</p>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] text-muted">
              {SITE.education.map((e) => (
                <li key={e} className="flex items-start gap-2">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">{STUDIO.stack}</p>
          </div>
        </div>
      </section>

      {/* Full-width banner under the About card. One crop per device: 2 tiles under 640px, 3 under 1024px, all 5 on desktop. */}
      <Photo
        photo="aboutBanner"
        className="aspect-[768/910] w-full sm:aspect-[1210/910] lg:aspect-[1920/911]"
        srcSet="/images/chi-sono-banner-sm.webp 768w, /images/chi-sono-banner-md.webp 1210w, /images/chi-sono-banner.webp 1920w"
        sizes="100vw"
      />

      <section aria-label="I numeri" className="container-page py-14">
        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <div className="flex items-center justify-center rounded-[var(--radius-lg)] bg-mist p-6 sm:p-12">
            <Photo photo="logo" imgClassName="object-contain" className="aspect-[1836/1452] w-full max-w-xl" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {STUDIO.stats.map((s, i) => (
              <div key={s.label} className={i === 0 ? 'flex min-w-0 flex-col justify-between rounded-[var(--radius-lg)] bg-signal p-4 sm:p-6' : 'flex min-w-0 flex-col justify-between rounded-[var(--radius-lg)] bg-mist p-4 sm:p-6'}>
                <StatFigure value={s.value} size="md" bar={false} />
                <p className="mt-5 font-display text-[clamp(0.95rem,0.85rem+0.5vw,1.1rem)] tracking-[-0.03em] sm:mt-6">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="competenze" className="container-page py-16">
        <SectionHeading id="competenze" eyebrow={isEn ? 'Skills & tools' : 'Competenze & strumenti'} title={STUDIO.skillsTitle.join(' ')} />
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">{STUDIO.skillsIntro}</p>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STUDIO.skills.map((s, i) => (
            <li key={s.title} className="flex min-w-0 flex-col rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
              <span className="text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-[clamp(1.35rem,1.1rem+0.8vw,1.6rem)] wrap-anywhere">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="metodo" className="on-dark bg-night text-white">
        <div className="container-page py-20">
          <BracketLabel tone="light" as="h2">
            <span id="metodo">{isEn ? 'Method / Digital humanism' : 'Metodo / Umanesimo digitale'}</span>
          </BracketLabel>
          <p className="mt-8 max-w-3xl font-display text-[clamp(1.75rem,1.1rem+2vw,3.1rem)] leading-[1.08] tracking-[-0.04em] normal-case">
            {STUDIO.methodTitle}
          </p>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/80">{STUDIO.methodBody}</p>
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {STUDIO.method.map((m, i) => (
              <li key={m.title} className="flex min-h-56 min-w-0 flex-col justify-between gap-6 rounded-[var(--radius-md)] border border-night-line p-5 sm:p-6">
                <span className="text-[13px] text-night-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2rem)] wrap-anywhere">{m.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">{m.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-6">
            <BracketLink to="/servizi" tone="light">
              {isEn ? 'Discover how I can help' : 'Scopri come posso aiutarti'}
            </BracketLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="chi-cta" className="bg-signal">
        <div className="container-page grid grid-cols-1 gap-10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="chi-cta" className="min-w-0 font-display text-[clamp(1.9rem,1rem+4vw,5.5rem)] leading-[0.9] wrap-anywhere">
            {isEn ? 'Every project starts with a conversation.' : 'Ogni progetto inizia da una conversazione.'}
            <span className="block text-ink/60">{isEn ? "Let's talk about your idea." : 'Parliamo della tua idea.'}</span>
          </h2>
          <div className="flex min-w-0 flex-col items-start gap-6">
            <p className="max-w-md text-[17px] leading-relaxed">{STUDIO.cta.title}</p>
            <ButtonLink to="/contatti" size="lg" iconRight={<ButtonArrow />}>
              {STUDIO.cta.button}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
