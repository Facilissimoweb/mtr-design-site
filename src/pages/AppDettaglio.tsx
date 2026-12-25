import { isEn } from '../lib/i18n'
import { APPS } from '../data/apps'
import { ShowcaseDetail } from '../components/ShowcaseDetail'

export function AppDettaglio() {
  return (
    <ShowcaseDetail
      items={APPS}
      basePath="/app"
      listLabel={isEn ? 'Apps' : 'App'}
      kindSuffix={isEn ? 'Real app' : 'App reale'}
      realAppNote
    />
  )
}
