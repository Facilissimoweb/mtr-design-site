export type Lang = 'it' | 'en'

const KEY = 'mtr-lang'

function readLang(): Lang {
  try {
    return localStorage.getItem(KEY) === 'en' ? 'en' : 'it'
  } catch {
    return 'it'
  }
}

/** The language is chosen once per page load: switching reloads the page. */
export const LANG = readLang()
export const isEn = LANG === 'en'

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    /* ignore */
  }
  window.location.reload()
}
