import { isEn } from '../lib/i18n'
import { PROTOTYPES, PROTOTYPES_PAGE } from '../data/prototypes'
import { ShowcaseList } from '../components/ShowcaseList'

export function Demo() {
  return (
    <ShowcaseList
      items={PROTOTYPES}
      page={PROTOTYPES_PAGE}
      basePath="/demo"
      ariaLabel={isEn ? 'Demos list' : 'Elenco demo'}
    />
  )
}
