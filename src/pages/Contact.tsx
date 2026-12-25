import { useState, type FormEvent } from 'react'

import { BracketLabel } from '../components/BracketLink'
import { Button, ButtonArrow, buttonClass } from '../components/Button'
import { Field, Input, Select, Textarea } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { Spark } from '../components/Spark'
import { CONTACT, SITE, WHATSAPP_URL } from '../content'
import { trackWhatsAppCtaClick } from '../lib/analytics'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Contact() {
  useDocumentTitle(isEn ? 'Contact' : 'Contatti', isEn ? 'Let us talk: tell me your idea via WhatsApp, phone or form. MTR Design, Macerata, with projects followed online all over Italy.' : 'Parliamone: raccontami la tua idea via WhatsApp, telefono o modulo. MTR Design, Macerata, con progetti seguiti online in tutta Italia.')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [type, setType] = useState('')
  const [idea, setIdea] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (name.trim().length < 2) next.name = isEn ? 'Write your name.' : 'Scrivi il tuo nome.'
    if (!EMAIL.test(email.trim())) next.email = isEn ? 'Enter a valid email address.' : 'Inserisci un indirizzo email valido.'
    if (!type) next.type = isEn ? 'Choose a project type.' : 'Scegli una tipologia di progetto.'
    if (idea.trim().length < 10) next.idea = isEn ? 'Tell me your idea in a few words.' : 'Raccontami la tua idea in poche parole.'
    setErrors(next)
    if (Object.keys(next).length) return
    const message = (isEn
      ? ['Hi Teresa,', `this is ${name.trim()}.`, `Project type: ${type}.`, `Email: ${email.trim()}.`, `My idea: ${idea.trim()}`]
      : ['Ciao Teresa,', `sono ${name.trim()}.`, `Tipologia di progetto: ${type}.`, `Email: ${email.trim()}.`, `La mia idea: ${idea.trim()}`]
    ).join(' ')
    trackWhatsAppCtaClick('contact-form')
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageHeader eyebrow={CONTACT.eyebrow} title={CONTACT.title as [string, string]} intro={CONTACT.intro} />
      <section className="container-page grid grid-cols-1 gap-12 py-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <aside className="flex min-w-0 flex-col gap-10">
          <div className="rounded-[var(--radius-lg)] bg-night p-6 text-white on-dark sm:p-8">
            <BracketLabel tone="light">{isEn ? 'Contact' : 'Contatti'}</BracketLabel>
            <h2 className="mt-6 font-display text-[clamp(1.8rem,1.5rem+1.5vw,3rem)] wrap-anywhere">{CONTACT.chatTitle}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/80">{CONTACT.chatBody}</p>
            <div className="mt-8 flex flex-col gap-2 text-white">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" onClick={() => trackWhatsAppCtaClick('contact-card')} className={buttonClass('light', 'md')}>
                {CONTACT.whatsappButton}
                <ButtonArrow />
              </a>
            </div>
          </div>
          <div className="border-t border-line pt-6">
            <h2 className="flex items-center gap-2 label-track">
              <Spark className="size-4" /> {SITE.location}
            </h2>
            <address className="mt-4 flex flex-col items-start gap-1 text-[15px] leading-relaxed not-italic">
              <p className="text-muted">{CONTACT.office}</p>
              <a href={`tel:+${SITE.whatsapp}`} className="link-underline mt-2 inline-flex min-h-10 items-center font-medium">
                {SITE.phoneDisplay}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" onClick={() => trackWhatsAppCtaClick('contact-details')} className="link-underline inline-flex min-h-10 items-center text-muted hover:text-ink">
                WhatsApp
              </a>
              <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 max-w-full items-center text-muted wrap-anywhere hover:text-ink">
                {SITE.email}
              </a>
            </address>
          </div>
        </aside>
        <form onSubmit={submit} noValidate className="flex min-w-0 flex-col gap-6">
          <Field label={isEn ? 'Name' : 'Nome'} error={errors.name}>
            {(a) => <Input {...a} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />}
          </Field>
          <Field label="Email" error={errors.email}>
            {(a) => <Input {...a} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />}
          </Field>
          <Field label={isEn ? 'Project type' : 'Tipologia di progetto'} error={errors.type}>
            {(a) => (
              <Select {...a} value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">{isEn ? 'Choose a type' : 'Scegli una tipologia'}</option>
                {CONTACT.projectTypes.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
            )}
          </Field>
          <Field label={isEn ? 'Tell me your idea' : 'Raccontami la tua idea'} error={errors.idea}>
            {(a) => <Textarea {...a} rows={6} value={idea} onChange={(e) => setIdea(e.target.value)} placeholder={isEn ? 'Goals, business, what you need.' : 'Obiettivi, attività, cosa ti serve.'} />}
          </Field>
          <p className="text-[13px] leading-relaxed text-muted">{CONTACT.formNote}</p>
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <Button type="submit" size="lg" iconRight={<ButtonArrow />}>
              {CONTACT.formButton}
            </Button>
          </div>
        </form>
      </section>
    </>
  )
}
