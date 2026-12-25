import { Link } from 'react-router'

import { FOOTER, SITE, WHATSAPP_URL } from '../content'
import { trackWhatsAppCtaClick } from '../lib/analytics'
import { isEn } from '../lib/i18n'
import { openCookiePrefs } from './CookiePrefs'
import { buttonClass } from './Button'
import { Spark } from './Spark'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="on-dark bg-night text-white">
      <div className="container-page grid grid-cols-1 gap-12 pt-16 pb-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:pt-20">
        <div className="min-w-0 max-w-md sm:col-span-2 lg:col-span-1">
          <Wordmark tone="light" size="lg" />
          <p className="mt-5 text-[15px] text-night-muted">
            {SITE.fullName} — {SITE.role}. {FOOTER.pitch}
          </p>
          <h2 className="mt-10 font-display text-[1.75rem]">{FOOTER.invite.title}</h2>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/contatti" className={buttonClass('solid', 'sm')}>
              {FOOTER.invite.primary}
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" onClick={() => trackWhatsAppCtaClick('footer-cta')} className={buttonClass('outline-light', 'sm')}>
              {FOOTER.invite.secondary}
            </a>
          </div>
        </div>
        <nav aria-label={isEn ? 'Explore' : 'Esplora'} className="min-w-0">
          <h2 className="label-track text-night-muted">{FOOTER.exploreTitle}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 sm:gap-x-6">
            {FOOTER.explore.map((n) => (
              <li key={n.to} className="min-w-0">
                <Link to={n.to} className="link-underline inline-flex min-h-10 min-w-10 items-center text-[15px]">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={isEn ? 'Contacts' : 'Contatti'} className="min-w-0">
          <h2 className="label-track text-night-muted">{FOOTER.contactTitle}</h2>
          <address className="mt-5 flex flex-col items-start gap-1 text-[15px] leading-relaxed not-italic">
            <a href={`tel:+${SITE.whatsapp}`} className="link-underline inline-flex min-h-10 min-w-10 items-center">
              {SITE.phoneDisplay}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" onClick={() => trackWhatsAppCtaClick('footer-contact')} className="link-underline inline-flex min-h-10 min-w-10 items-center">
              WhatsApp
            </a>
            <Link to="/contatti" className="link-underline inline-flex min-h-10 min-w-10 items-center">
              {isEn ? 'Contact form' : 'Modulo di contatto'}
            </Link>
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 min-w-10 max-w-full items-center wrap-anywhere">
              {SITE.email}
            </a>
            <span className="mt-2 inline-flex items-center gap-2 text-night-muted">
              <Spark className="size-4" /> {SITE.location}
            </span>
          </address>
        </nav>
      </div>
      <div className="container-page flex flex-col gap-4 border-t border-night-line py-6 text-[13px] text-night-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p className="min-w-0">
          © {new Date().getFullYear()} {SITE.fullName} — {SITE.name} · P. IVA {SITE.vat}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6">
          {FOOTER.legal.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="link-underline inline-flex min-h-10 min-w-10 items-center hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <button type="button" onClick={openCookiePrefs} className="link-underline inline-flex min-h-10 min-w-10 items-center hover:text-white">
              {FOOTER.cookieButton}
            </button>
          </li>
        </ul>
      </div>
    </footer>
  )
}
