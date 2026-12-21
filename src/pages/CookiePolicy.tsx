import { Button } from '../components/Button'
import { openCookiePrefs } from '../components/CookiePrefs'
import { LegalPage } from '../components/LegalPage'
import { COOKIE, LEGAL } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function CookiePolicy() {
  useDocumentTitle('Cookie policy', 'Cookie policy di MTR Design: nessun tracciamento, preferenze nel browser e contenuti esterni solo previo consenso.')
  return (
    <LegalPage
      eyebrow={COOKIE.eyebrow}
      title={COOKIE.title as [string, string]}
      label="Cookie"
      updated={LEGAL.updated}
      sections={LEGAL.cookie}
      aside={
        <Button variant="outline" size="sm" onClick={openCookiePrefs}>
          Preferenze cookie
        </Button>
      }
    />
  )
}
