import { useEffect } from 'react'

import { SITE } from '../content'

const SITE_URL = 'https://www.mtrdesign.me'

/** Sets the page title and meta tags (description, Open Graph, Twitter). */
export function useDocumentTitle(title?: string, description?: string) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.role}`
    document.title = fullTitle

    const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/'
    const url = `${SITE_URL}${normalizedPath}`

    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
      setMeta('name', 'twitter:description', description)
    }
    setMeta('property', 'og:title', fullTitle)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE.name)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('property', 'og:image', `${SITE_URL}/images/chi-sono-banner.webp`)
    setMeta('name', 'twitter:image', `${SITE_URL}/images/chi-sono-banner.webp`)

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = url
  }, [title, description])
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}
