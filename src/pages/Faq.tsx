import { Accordion } from '../components/Accordion'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { PageHeader } from '../components/PageHeader'
import { FAQ_GROUPS, FAQ_PAGE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Faq() {
  useDocumentTitle('FAQ', 'Risposte su servizi, prezzi, tempi, metodo e intelligenza artificiale di MTR Design.')
  return (
    <>
      <PageHeader eyebrow={FAQ_PAGE.eyebrow} title={FAQ_PAGE.title as [string, string]} intro={FAQ_PAGE.intro} />
      <section aria-label="Domande frequenti" className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <BracketLabel as="h2">Argomenti</BracketLabel>
            <ul className="mt-6 flex flex-col gap-2">
              {FAQ_GROUPS.map((g, i) => (
                <li key={g.title}>
                  <a href={`#faq-${i}`} className="inline-flex min-h-10 items-center text-[15px] text-muted hover:text-ink">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
            <BracketLink to="/contatti" className="mt-8">
              {FAQ_PAGE.contactLink}
            </BracketLink>
          </div>
          <div className="flex flex-col gap-14">
            {FAQ_GROUPS.map((g, i) => (
              <section key={g.title} id={`faq-${i}`} aria-labelledby={`faq-title-${i}`} className="scroll-mt-24">
                <h2 id={`faq-title-${i}`} className="font-display text-[clamp(1.8rem,1.3rem+1.2vw,2.5rem)]">
                  {g.title}
                </h2>
                <Accordion className="mt-6" items={g.items.map((it, n) => ({ id: `faq-${i}-${n}`, title: it.q, body: it.a }))} />
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
