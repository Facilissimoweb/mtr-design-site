import { LegalPage } from '../components/LegalPage'
import { LEGAL, PRIVACY } from '../content'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function PrivacyPolicy() {
  useDocumentTitle(isEn ? 'Privacy policy' : 'Privacy policy', isEn ? 'MTR Design privacy policy, Maria Teresa Rogani: data, contact form, preferences and rights.' : 'Informativa sulla privacy di MTR Design, Maria Teresa Rogani: dati, modulo contatti, preferenze e diritti.')
  return <LegalPage eyebrow={PRIVACY.eyebrow} title={PRIVACY.title as [string, string]} label="Privacy" updated={LEGAL.updated} sections={LEGAL.privacy} />
}
