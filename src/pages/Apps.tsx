import { isEn } from '../lib/i18n'
import { APPS, APPS_PAGE } from '../data/apps'
import { ShowcaseList } from '../components/ShowcaseList'

export function Apps() {
  return (
    <ShowcaseList
      items={APPS}
      page={APPS_PAGE}
      basePath="/app"
      ariaLabel={isEn ? 'Apps list' : 'Elenco app'}
    />
  )
}
