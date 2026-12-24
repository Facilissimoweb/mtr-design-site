import * as it from './siteCode.it'
import * as en from './siteCode.en'
import { isEn } from './lib/i18n'

const mod = isEn ? en : it

export const SITE_CODE = mod.SITE_CODE