import { BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink } from '../components/Button'
import { PageHeader, SectionHeading } from '../components/PageHeader'
import { SITE_CODE } from '../siteCode'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function SiteInCodice() {
  useDocumentTitle(isEn ? 'Custom coded site' : 'Sito su misura in codice', isEn ? 'How code delivery works: GitHub repository, Vercel deploy, documentation and project handover to the client.' : 'Come funziona la consegna di un sito in codice: repository GitHub, deploy Vercel, documentazione e passaggio del progetto al cliente.')
  return (
    <>
      <PageHeader
        eyebrow={SITE_CODE.eyebrow}
        title={SITE_CODE.title as [string, string]}
        intro={SITE_CODE.intro}
        aside={
          <ButtonLink to="/contatti" iconRight={<ButtonArrow />} className="self-start">
            {isEn ? "Let's talk" : 'Parliamone'}
          </ButtonLink>
        }
      />

      <section aria-labelledby="ricevi" className="container-page py-16">
        <SectionHeading id="ricevi" eyebrow={isEn ? 'What you get' : 'Cosa ricevi'} title={isEn ? 'Everything moves to your account.' : 'Tutto passa sul tuo account.'} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SITE_CODE.receive.map((r, i) => (
            <li key={r.title} className="flex min-w-0 flex-col rounded-[var(--radius-md)] bg-mist p-5 sm:p-6">
              <span className="text-[13px] text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-[clamp(1.35rem,1.1rem+0.8vw,1.6rem)] wrap-anywhere">{r.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{r.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="come-funziona" className="border-y border-line">
        <div className="container-page py-16">
          <SectionHeading id="come-funziona" eyebrow={isEn ? 'How it works' : 'Come funziona'} title={isEn ? 'Four steps.' : 'Quattro tappe.'} />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SITE_CODE.steps.map((s, i) => (
              <li key={s.title} className="flex min-h-56 min-w-0 flex-col justify-between gap-6 rounded-[var(--radius-md)] bg-paper p-5 ring-1 ring-line sm:p-6">
                <span className="font-figure text-[clamp(2.25rem,2rem+1.5vw,3.5rem)] leading-none">{String(i + 1).padStart(2, '0')}</span>
                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.4rem,1.15rem+1vw,1.75rem)] wrap-anywhere">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="confronto" className="container-page py-16">
        <SectionHeading id="confronto" eyebrow={isEn ? 'Comparison' : 'Confronto'} title={SITE_CODE.compareTitle} />
        <div className="mt-10 -mx-4 overflow-x-auto overscroll-x-contain px-4 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label={isEn ? 'Comparison table' : 'Tabella di confronto'}>
          <table className="w-full min-w-[640px] border-separate border-spacing-y-3 text-left">
            <thead>
              <tr className="text-[12px] text-muted">
                <th scope="col" className="font-medium">
                  {isEn ? 'Criterion' : 'Criterio'}
                </th>
                <th scope="col" className="font-medium">
                  {isEn ? 'Managed website' : 'Formula Sito Gestito'}
                </th>
                <th scope="col" className="font-medium">
                  {isEn ? 'Custom coded site' : 'Sito su misura in codice'}
                </th>
              </tr>
            </thead>
            <tbody>
              {SITE_CODE.compare.map((row) => (
                <tr key={row.criterion} className="align-top text-[15px] leading-relaxed">
                  <th scope="row" className="rounded-l-[var(--radius-sm)] bg-mist p-4 pr-6 font-medium text-ink">
                    {row.criterion}
                  </th>
                  <td className="bg-mist p-4 pr-6 text-muted">{row.managed}</td>
                  <td className="rounded-r-[var(--radius-sm)] bg-mist p-4 text-muted">{row.code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 flex flex-wrap gap-6">
          <BracketLink to="/faq">{isEn ? 'Questions about prices and timing' : 'Domande su prezzi e tempi'}</BracketLink>
        </div>
      </section>

      <section aria-labelledby="codice-cta" className="bg-signal">
        <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="codice-cta" className="min-w-0 font-display text-[clamp(2.1rem,1.2rem+5vw,5.5rem)] leading-[0.9] wrap-anywhere">
            {isEn ? 'Tell me what you want to build.' : 'Raccontami cosa vuoi realizzare.'}
            <span className="block text-ink/60">{isEn ? "Let's talk." : 'Parliamone.'}</span>
          </h2>
          <div className="flex min-w-0 flex-col items-start gap-6">
            <p className="max-w-md text-[17px] leading-relaxed">{isEn ? 'Written quote, no hidden costs, payment in instalments possible.' : 'Preventivo scritto, nessun costo nascosto, pagamento a rate possibile.'}</p>
            <ButtonLink to="/contatti" size="lg" iconRight={<ButtonArrow />}>
              {SITE_CODE.cta.button}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
