import { isEn } from './i18n'

const LOCALE = isEn ? 'en-GB' : 'it-IT'

export const pad2 = (n: number) => String(n).padStart(2, '0')

export const formatNumber = (n: number) => n.toLocaleString(LOCALE, { maximumFractionDigits: 1 })

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' })
