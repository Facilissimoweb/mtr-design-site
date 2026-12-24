import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Chat } from './components/Chat'
import { CookiePrefs } from './components/CookiePrefs'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Preloader } from './components/Preloader'
import { ToastProvider } from './components/Toast'
import { isEn } from './lib/i18n'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

const Article = lazy(() => import('./pages/Article').then((m) => ({ default: m.Article })))
const Blog = lazy(() => import('./pages/Blog').then((m) => ({ default: m.Blog })))
const ChiSono = lazy(() => import('./pages/ChiSono').then((m) => ({ default: m.ChiSono })))
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy').then((m) => ({ default: m.CookiePolicy })))
const Faq = lazy(() => import('./pages/Faq').then((m) => ({ default: m.Faq })))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy })))
const Prototipi = lazy(() => import('./pages/Prototipi').then((m) => ({ default: m.Prototipi })))
const PrototipoDettaglio = lazy(() => import('./pages/PrototipoDettaglio').then((m) => ({ default: m.PrototipoDettaglio })))
const Servizi = lazy(() => import('./pages/Servizi').then((m) => ({ default: m.Servizi })))
const SiteInCodice = lazy(() => import('./pages/SiteInCodice').then((m) => ({ default: m.SiteInCodice })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
        tabIndex={-1}
      >
        <ErrorBoundary>
          <Suspense fallback={<div className="flex min-h-[40vh] items-center justify-center text-muted">{isEn ? 'Loading…' : 'Caricamento…'}</div>}>
            <Routes location={location}>
            <Route index element={<Home />} />
            <Route path="chi-sono" element={<ChiSono />} />
            <Route path="servizi" element={<Servizi />} />
            <Route path="sito-in-codice" element={<SiteInCodice />} />
            <Route path="prototipi" element={<Prototipi />} />
            <Route path="prototipi/:slug" element={<PrototipoDettaglio />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<Article />} />
            <Route path="faq" element={<Faq />} />
            <Route path="contatti" element={<Contact />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="cookie-policy" element={<CookiePolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </ErrorBoundary>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <ScrollToTop />
          <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-2.5 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            {isEn ? 'Skip to content' : 'Vai al contenuto'}
          </a>
          <div className="flex min-h-svh supports-[height:100dvh]:min-h-dvh flex-col">
            <Header />
            <Pages />
            <Footer />
          </div>
          <CookiePrefs />
          <Chat />
          <Preloader />
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
