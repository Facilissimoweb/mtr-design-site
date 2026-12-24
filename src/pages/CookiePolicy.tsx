import { Button } from '../components/Button'
import { openCookiePrefs } from '../components/CookiePrefs'
import { LegalPage } from '../components/LegalPage'
import { COOKIE, LEGAL } from '../content'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function CookiePolicy() {
  useDocumentTitle(isEn ? 'Cookie policy' : 'Cookie policy', isEn ? 'MTR Design cookie policy: no tracking, browser preferences and external content only with prior consent.' : 'Cookie policy di MTR Design: nessun tracciamento, preferenze nel browser e contenuti esterni solo previo consenso.')
  return (
    <LegalPage
      eyebrow={COOKIE.eyebrow}
      title={COOKIE.title as [string, string]}
      label={isEn ? 'Cookie' : 'Cookie'}
      updated={LEGAL.updated}
      sections={LEGAL.cookie}
      aside={
        <Button variant="outline" size="sm" onClick={openCookiePrefs}>
          {isEn ? 'Cookie preferences' : 'Preferenze cookie'}
        </Button>
      }
    />
  )
}
