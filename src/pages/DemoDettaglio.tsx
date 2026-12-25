import { isEn } from '../lib/i18n'
import { PROTOTYPES } from '../data/prototypes'
import { ShowcaseDetail } from '../components/ShowcaseDetail'

export function DemoDettaglio() {
  return (
    <ShowcaseDetail
      items={PROTOTYPES}
      basePath="/demo"
      listLabel={isEn ? 'Demos' : 'Demo'}
      kindSuffix={isEn ? 'Independent demo' : 'Demo indipendente'}
    />
  )
}
