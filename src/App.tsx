import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { CookiePrefs } from './components/CookiePrefs'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ToastProvider } from './components/Toast'
import { Article } from './pages/Article'
import { Blog } from './pages/Blog'
import { ChiSono } from './pages/ChiSono'
import { Contact } from './pages/Contact'
import { CookiePolicy } from './pages/CookiePolicy'
import { Faq } from './pages/Faq'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { Servizi } from './pages/Servizi'
import { SiteInCodice } from './pages/SiteInCodice'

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
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="chi-sono" element={<ChiSono />} />
          <Route path="servizi" element={<Servizi />} />
          <Route path="sito-in-codice" element={<SiteInCodice />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<Article />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contatti" element={<Contact />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="cookie-policy" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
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
            Vai al contenuto
          </a>
          <div className="flex min-h-svh flex-col">
            <Header />
            <Pages />
            <Footer />
          </div>
          <CookiePrefs />
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
