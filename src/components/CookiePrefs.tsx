import { useEffect, useState } from 'react'

import { readJson, writeJson } from '../lib/storage'
import { Button } from './Button'
import { Modal } from './Modal'

const KEY = 'mtr:cookie-consent'

type Consent = { all: boolean; savedAt: string }

/** Opens the cookie preferences dialog from anywhere (footer, menu, policies). */
export function openCookiePrefs() {
  window.dispatchEvent(new Event('mtr:open-cookie-prefs'))
}

export function CookiePrefs() {
  const [open, setOpen] = useState(false)
  const [consent, setConsent] = useState<Consent | null>(() => readJson<Consent | null>(KEY, null))
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('mtr:open-cookie-prefs', onOpen)
    return () => window.removeEventListener('mtr:open-cookie-prefs', onOpen)
  }, [])
  const save = (all: boolean) => {
    const value = { all, savedAt: new Date().toISOString() }
    writeJson(KEY, value)
    setConsent(value)
    setOpen(false)
  }
  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title="Preferenze cookie"
      description="Scegli come usare preferenze e contenuti esterni. Nessun analytics, pixel o cookie di tracciamento."
    >
      <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-muted">
        <p>
          Le preferenze vengono salvate solo nel tuo browser. I contenuti esterni e i servizi di condivisione si caricano solo previo consenso.
        </p>
        <p className="text-[13px]">
          {consent ? (consent.all ? 'Hai accettato tutti i servizi.' : 'Hai scelto solo i servizi necessari.') : 'Non hai ancora espresso una preferenza.'}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => save(true)}>Accetta tutti</Button>
          <Button variant="outline" onClick={() => save(false)}>
            Solo necessari
          </Button>
        </div>
      </div>
    </Modal>
  )
}
