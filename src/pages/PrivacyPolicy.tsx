import { LegalPage } from '../components/LegalPage'
import { LEGAL, PRIVACY } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function PrivacyPolicy() {
  useDocumentTitle('Privacy policy', 'Informativa sulla privacy di MTR Design, Maria Teresa Rogani: dati, modulo contatti, preferenze e diritti.')
  return <LegalPage eyebrow={PRIVACY.eyebrow} title={PRIVACY.title as [string, string]} label="Privacy" updated={LEGAL.updated} sections={LEGAL.privacy} />
}
