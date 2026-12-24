import { Accordion } from '../components/Accordion'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { SERVICES, SERVICES_NOTE } from '../content'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Servizi() {
  useDocumentTitle(isEn ? 'Services & formulas' : 'Servizi & Formule', isEn ? 'MTR Design services and formulas with clear starting prices: strategic consulting & UX/UI, landing pages, custom sites, managed website, visual identity and CMS management.' : 'Servizi e formule di MTR Design con prezzi di partenza chiari: consulenza strategica & UX/UI, landing page, siti su misura, Sito Gestito, identità visiva e gestione CMS.')
  return (
    <>
      <PageHeader
        eyebrow={isEn ? 'Services & formulas' : 'Servizi & Formule'}
        title={isEn ? ['The best ideas deserve', 'the right form.'] : ['Le idee migliori meritano', 'la forma giusta.']}
        intro={isEn ? 'From the first intuition to a complete online presence, we choose together what your project really needs.' : 'Dalla prima intuizione alla presenza online completa, scegliamo insieme ciò che serve davvero al tuo progetto.'}
        aside={
          <ButtonLink to="/contatti" iconRight={<ButtonArrow />} className="self-start">
            {isEn ? "Let's talk" : 'Parliamone'}
          </ButtonLink>
        }
      />

      <section aria-labelledby="servizi" className="container-page py-16">
        <h2 id="servizi" className="sr-only">
          Servizi
        </h2>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
          <div className="min-w-0">
            <BracketLabel as="span">{isEn ? 'Six services' : 'Sei servizi'}</BracketLabel>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">
              {isEn ? 'Open an item to see description, who it is for, what it includes, what you get and the starting price.' : 'Apri una voce per vedere descrizione, per chi è pensata, cosa comprende, cosa ricevi e il prezzo di partenza.'}
            </p>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">{SERVICES_NOTE.conditions}</p>
          </div>
          <Accordion
            defaultOpen={SERVICES[0].id}
            items={SERVICES.map((s) => ({
              id: s.id,
              title: `${s.index} · ${s.title}`,
              meta: s.price,
              body: (
                <div className="flex flex-col gap-5">
                  <p>{s.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="round inline-flex min-h-7 max-w-full items-center rounded-full border border-ink px-3 py-1 text-[12px] font-medium text-ink">{s.label}</span>
                    <span className="round inline-flex min-h-7 max-w-full items-center rounded-full bg-signal px-3 py-1 text-[12px] font-medium text-ink">{s.price}</span>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-ink">{isEn ? 'For whom' : 'Per chi'}</p>
                    <p className="mt-1">{s.forWho}</p>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-ink">{isEn ? 'What it includes' : 'Cosa comprende'}</p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {s.includes.map((it) => (
                        <li key={it} className="flex min-w-0 items-start gap-2">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-ink">{isEn ? 'Outcome' : 'In uscita'}</p>
                    <p className="mt-1">{s.outcome}</p>
                  </div>
                  <BracketLink to="/contatti" className="text-[13px]">
                    {isEn ? "Let's talk about this" : 'Parliamone di questo'}
                  </BracketLink>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="nota" className="border-y border-line bg-mist">
        <div className="container-page grid gap-8 py-16 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <h2 id="nota" className="min-w-0 font-display text-[clamp(2.1rem,1.4rem+3vw,4rem)] wrap-anywhere">
            {SERVICES_NOTE.title}
          </h2>
          <div className="min-w-0">
            <p className="max-w-xl text-[17px] leading-relaxed text-muted">{SERVICES_NOTE.body}</p>
            <p className="mt-4 max-w-xl text-[15px] font-medium">{SERVICES_NOTE.conditions}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="servizi-cta" className="bg-signal">
        <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="servizi-cta" className="min-w-0 font-display text-[clamp(2.1rem,1.2rem+5vw,5.5rem)] leading-[0.9] wrap-anywhere">
            {isEn ? 'Where do we start?' : 'Da dove cominciamo?'}
            <span className="block text-ink/60">{isEn ? 'Tell me what you want to build.' : 'Raccontami cosa vuoi realizzare.'}</span>
          </h2>
          <div className="flex min-w-0 flex-col items-start gap-6">
            <p className="max-w-md text-[17px] leading-relaxed">{isEn ? 'First no-obligation chat, written quote and no hidden costs.' : 'Prima chiacchierata senza impegno, preventivo scritto e nessun costo nascosto.'}</p>
            <ButtonLink to="/contatti" size="lg" iconRight={<ButtonArrow />}>
              {isEn ? "Let's talk" : 'Parliamone'}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
