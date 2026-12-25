// Minimal, privacy-friendly tracking for WhatsApp CTA clicks.
// No cookies, no personal data: only an event name and an optional section label.
// The event is dispatched as a CustomEvent on `window` so it can be observed in
// the browser (DevTools) and forwarded to any analytics already present
// (gtag, Plausible, Umami, dataLayer) without adding dependencies.

import { useCallback } from 'react'

export const WHATSAPP_CTA_EVENT = 'mtr:whatsapp-cta-click'

type AnalyticsGlobals = {
  gtag?: (...args: unknown[]) => void
  plausible?: (event: string, options?: { props?: Record<string, string> }) => void
  umami?: { track: (event: string, data?: Record<string, string>) => void }
  dataLayer?: Array<Record<string, unknown>>
}

function analyticsGlobals(): AnalyticsGlobals {
  return (typeof window === 'undefined' ? {} : (window as unknown as AnalyticsGlobals))
}

export function trackWhatsAppCtaClick(section?: string): void {
  if (typeof window === 'undefined') return
  const label = (section ?? '').trim() || 'unknown'

  try {
    window.dispatchEvent(new CustomEvent(WHATSAPP_CTA_EVENT, { detail: { section: label } }))
  } catch {
    /* ignore */
  }

  const globals = analyticsGlobals()
  try {
    globals.gtag?.('event', 'whatsapp_cta_click', {
      event_category: 'cta',
      event_label: label,
    })
  } catch {
    /* ignore */
  }
  try {
    globals.plausible?.('WhatsApp CTA Click', { props: { section: label } })
  } catch {
    /* ignore */
  }
  try {
    globals.umami?.track('whatsapp_cta_click', { section: label })
  } catch {
    /* ignore */
  }
  try {
    globals.dataLayer?.push({ event: 'whatsapp_cta_click', section: label })
  } catch {
    /* ignore */
  }
}

// Backwards/alternative names for convenience.
export const trackWhatsAppClick = trackWhatsAppCtaClick
export const trackWhatsAppCTA = trackWhatsAppCtaClick

export function useTrackWhatsAppCta(section: string): () => void {
  return useCallback(() => trackWhatsAppCtaClick(section), [section])
}

export const useWhatsAppCtaTracking = useTrackWhatsAppCta
export const useTrackWhatsAppClick = useTrackWhatsAppCta
