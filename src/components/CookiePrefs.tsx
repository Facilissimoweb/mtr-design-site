import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

import { readJson, writeJson } from '../lib/storage'
import { isEn } from '../lib/i18n'
import { Button } from './Button'
import { Modal } from './Modal'

const KEY = 'mtr:cookie-consent'
const BANNER_KEY = 'mtr:cookie-banner-shown'
const BANNER_INTERVAL_MS = 24 * 60 * 60 * 1000

type Consent = { all: boolean; savedAt: string }

/** True on first visit, then again only after 24h from the last banner display. */
function shouldShowBanner() {
  const last = readJson<unknown>(BANNER_KEY, null)
  return typeof last !== 'number' || Date.now() - last >= BANNER_INTERVAL_MS
}

/** Opens the cookie preferences dialog from anywhere (footer, menu, policies). */
export function openCookiePrefs() {
  window.dispatchEvent(new Event('mtr:open-cookie-prefs'))
}

export function CookiePrefs() {
  const [open, setOpen] = useState(false)
  const [banner, setBanner] = useState(false)
  const [consent, setConsent] = useState<Consent | null>(() => readJson<Consent | null>(KEY, null))
  useEffect(() => {
    if (shouldShowBanner()) {
      writeJson(BANNER_KEY, Date.now())
      setBanner(true)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('mtr:open-cookie-prefs', onOpen)
    return () => window.removeEventListener('mtr:open-cookie-prefs', onOpen)
  }, [])
  const save = (all: boolean) => {
    const value = { all, savedAt: new Date().toISOString() }
    writeJson(KEY, value)
    setConsent(value)
    setOpen(false)
    setBanner(false)
  }
  return (
    <>
      <AnimatePresence>
        {banner && (
          <motion.div
            role="region"
            aria-label={isEn ? 'Cookie notice' : 'Avviso cookie'}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-3 left-3 right-20 z-[55] flex max-h-[calc(100dvh-5.5rem)] flex-col gap-4 overflow-y-auto overscroll-contain rounded-[var(--radius-lg)] bg-paper p-5 shadow-[var(--shadow-float)] sm:bottom-6 sm:left-6 sm:right-24 sm:max-w-2xl sm:flex-row sm:items-center sm:p-6"
          >
            <p className="min-w-0 flex-1 text-sm leading-relaxed text-muted">
              {isEn ? 'I only use preferences saved in your browser. External content loads only with prior consent.' : 'Uso solo preferenze salvate nel tuo browser. I contenuti esterni si caricano solo previo consenso.'}{' '}
              <Link to="/cookie-policy" className="link-underline text-ink">
                Cookie policy
              </Link>
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="sm" onClick={() => save(true)}>
                {isEn ? 'Accept all' : 'Accetta tutti'}
              </Button>
              <Button size="sm" variant="outline" onClick={() => save(false)}>
                {isEn ? 'Necessary only' : 'Solo necessari'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={isEn ? 'Cookie preferences' : 'Preferenze cookie'}
        description={isEn ? 'Choose how to use preferences and external content. No analytics, pixels or tracking cookies.' : 'Scegli come usare preferenze e contenuti esterni. Nessun analytics, pixel o cookie di tracciamento.'}
      >
        <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-muted">
          <p>
            {isEn ? 'Preferences are saved only in your browser. External content and sharing services load only with prior consent.' : 'Le preferenze vengono salvate solo nel tuo browser. I contenuti esterni e i servizi di condivisione si caricano solo previo consenso.'}
          </p>
          <p className="text-[13px]">
            {consent ? (consent.all ? (isEn ? 'You accepted all services.' : 'Hai accettato tutti i servizi.') : (isEn ? 'You chose necessary services only.' : 'Hai scelto solo i servizi necessari.')) : (isEn ? 'You have not expressed a preference yet.' : 'Non hai ancora espresso una preferenza.')}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => save(true)}>{isEn ? 'Accept all' : 'Accetta tutti'}</Button>
            <Button variant="outline" onClick={() => save(false)}>
              {isEn ? 'Necessary only' : 'Solo necessari'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
