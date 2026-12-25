import { Globe, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router'

import { NAV, SITE, WHATSAPP_URL } from '../content'
import { trackWhatsAppCtaClick } from '../lib/analytics'
import { isEn, setLang } from '../lib/i18n'
import { cx } from '../lib/cx'
import { openCookiePrefs } from './CookiePrefs'
import { ButtonLink, IconButton } from './Button'
import { useFocusTrap } from './Modal'
import { Spark } from './Spark'
import { Wordmark } from './Wordmark'

/** Full-screen black menu, opened by the three-line button. */
export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return createPortal(<AnimatePresence>{open && <Panel onClose={onClose} />}</AnimatePresence>, document.body)
}

function Panel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(true, ref, onClose)
  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Site menu' : 'Menu del sito'}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      className="on-dark fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-night text-white"
    >
      <div className="container-page flex h-20 shrink-0 items-center justify-between">
        <Wordmark tone="light" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { onClose(); setLang(isEn ? 'it' : 'en') }}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-[13px] font-medium text-white transition-colors hover:bg-white/10"
            aria-label={isEn ? 'Switch to Italian' : 'Switch to English'}
          >
            <Globe className="size-4" aria-hidden />
            {isEn ? 'Italiano' : 'English'}
          </button>
          <IconButton tone="glass" aria-label={isEn ? 'Close menu' : 'Chiudi menu'} onClick={onClose}>
            <X className="size-5" />
          </IconButton>
        </div>
      </div>
      <div className="container-page grid flex-1 gap-10 pt-6 pb-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
        <nav aria-label={isEn ? 'Main menu' : 'Menu principale'} className="min-w-0">
          <ul className="flex flex-col">
            {NAV.map((n, i) => (
              <motion.li
                key={n.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-night-line"
              >
                <NavLink
                  to={n.to}
                  end={n.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cx(
                      'group/mi flex items-baseline gap-3 py-3 font-display text-[clamp(2.25rem,1.25rem+4vw,5.25rem)] wrap-anywhere transition-colors hover:text-signal sm:gap-5',
                      isActive ? 'text-signal' : 'text-white',
                    )
                  }
                >
                  <span className="shrink-0 font-sans text-[13px] tracking-normal text-night-muted tabular-nums">{String(i).padStart(2, '0')}</span>
                  {n.label}
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </nav>
        <div className="flex min-w-0 flex-col justify-end gap-10">
          <ButtonLink to="/contatti" variant="outline-light" onClick={onClose} className="self-start">
            {isEn ? "Let's talk" : 'Parliamone'}
          </ButtonLink>
          <div>
            <p className="flex items-center gap-2 label-track text-night-muted">
              <Spark className="size-4" /> {SITE.location}
            </p>
            <address className="mt-3 flex flex-col gap-1 text-[15px] leading-relaxed text-white not-italic">
              <a href={`tel:+${SITE.whatsapp}`} className="link-underline inline-flex min-h-10 items-center">
                {SITE.phoneDisplay}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" onClick={() => trackWhatsAppCtaClick('menu')} className="link-underline inline-flex min-h-10 items-center">
                WhatsApp
              </a>
              <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 items-center">
                {SITE.email}
              </a>
            </address>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            <button type="button" onClick={() => { onClose(); openCookiePrefs() }} className="link-underline inline-flex min-h-10 items-center text-white">
              {isEn ? 'Cookie preferences' : 'Preferenze cookie'}
            </button>
            <Link to="/privacy-policy" onClick={onClose} className="link-underline inline-flex min-h-10 items-center text-night-muted hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
