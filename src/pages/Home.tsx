import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react'

import { Accordion } from '../components/Accordion'
import { GeometricAvatar } from '../components/GeometricAvatar'
import { BracketLabel, BracketLink } from '../components/BracketLink'
import { ButtonArrow, ButtonLink, IconButton, buttonClass } from '../components/Button'
import { Tag } from '../components/Chip'
import { Field, Input, Select } from '../components/Field'
import { GlassCard } from '../components/GlassCard'
import { Marquee } from '../components/Marquee'
import { MenuButton } from '../components/MenuButton'
import { MetaRow } from '../components/MetaRow'
import { SectionHeading } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { ProgressRing } from '../components/ProgressRing'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectLink } from '../components/ProjectLink'
import { ProjectStack } from '../components/ProjectStack'
import { Reveal } from '../components/Reveal'
import { Sparkline } from '../components/Sparkline'
import { StatFigure } from '../components/StatFigure'
import { trackWhatsAppCtaClick } from '../lib/analytics'
import { FAQ_GROUPS, FEATURED, HOME, PROJECTS, SITE, WHATSAPP_URL } from '../content'
import { cx } from '../lib/cx'
import { isEn } from '../lib/i18n'
import { useIntroDone } from '../lib/intro'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useReducedMotion } from '../lib/useReducedMotion'

const featured = FEATURED.map((slug) => PROJECTS.find((p) => p.slug === slug)!).filter(Boolean)

type ProjectSelection = {
  selected: number
  setSelected: Dispatch<SetStateAction<number>>
}
const OVERLAY_STYLE = { background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)' }
const FAQ_PREVIEW = [FAQ_GROUPS[0].items[0], FAQ_GROUPS[1].items[2], FAQ_GROUPS[2].items[0], FAQ_GROUPS[3].items[0]]

export function Home() {
  useDocumentTitle(
    isEn ? 'Web design, websites and visual identity' : 'Web design, siti e identità visiva',
    isEn ? 'MTR Design, M. Teresa Rogani: Full-Stack Web Developer & Product Designer in Macerata. Websites, landing pages, visual identity and managed website, followed online all over Italy.' : 'MTR Design, M. Teresa Rogani: Full-Stack Web Developer & Product Designer a Macerata. Siti web, landing page, identità visiva e Sito Gestito, seguiti online in tutta Italia.',
  )
  const [selectedProject, setSelectedProject] = useState(0)
  return (
    <>
      <Hero />
      <PhotoStage selected={selectedProject} setSelected={setSelectedProject} />
      <Marquee />
      <Showcase selected={selectedProject} setSelected={setSelectedProject} />
      <Approach />
      <PerChi />
      <HomeFaq />
      <SelectedWork />
      <CallToAction />
    </>
  )
}

// ---------------------------------------------------------------------------
// 1. White split hero

function Hero() {
  const introDone = useIntroDone()
  // Only on the first load: wait for the preloader to fade before entering.
  const [waitsIntro] = useState(() => !introDone)
  const shown = introDone || !waitsIntro
  return (
    <section aria-labelledby="hero-title" className="bg-paper">
      <motion.div
        initial={waitsIntro ? { opacity: 0, y: 18 } : false}
        animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:min-h-[clamp(560px,45vw,660px)] lg:grid-cols-[57fr_43fr]"
      >
        <div className="flex min-w-0 flex-col justify-between gap-12 px-5 pt-10 pb-8 sm:gap-16 md:px-10 lg:pr-6 lg:pb-[clamp(28px,2.6vw,38px)] lg:pl-[clamp(40px,4.5vw,64px)] lg:pt-[clamp(40px,3.9vw,56px)]">
          <div className="min-w-0">
            <p className="label-track text-muted">{HOME.eyebrow}</p>
            <p className="mt-4 text-[15px] font-medium text-muted">{HOME.role}</p>
            <h1 id="hero-title" className="mt-6 font-display text-[clamp(2.35rem,0.5rem+4.6vw,4.55rem)] leading-[0.92] wrap-anywhere">
              <span className="block">{HOME.title[0]}</span>
              <span className="block text-ash">{HOME.title[1]}</span>
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">{HOME.intro}</p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <MenuButton size="hero" open={false} onClick={() => window.dispatchEvent(new Event('plinth:open-menu'))} />
            <ButtonLink to="/contatti" className="h-[clamp(44px,3.6vw,52px)] gap-[clamp(12px,1.4vw,28px)] px-[clamp(16px,1.6vw,24px)]" iconRight={<ButtonArrow />}>
              <span className="text-[11px] leading-[1.2] font-semibold tracking-[0.06em] uppercase sm:tracking-[0.2em]">{HOME.view}</span>
            </ButtonLink>
          </div>
        </div>
        <HeroFigure />
      </motion.div>
    </section>
  )
}

function HeroFigure() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const stat = HOME.stats[i]
  useEffect(() => {
    if (reduced || paused) return
    const t = window.setInterval(() => setI((n) => (n + 1) % HOME.stats.length), 5200)
    return () => window.clearInterval(t)
  }, [reduced, paused])
  return (
    <div
      className="relative flex min-h-[380px] min-w-0 flex-col border-t border-line px-5 pt-8 pb-8 sm:min-h-[420px] md:px-10 lg:border-t-0 lg:border-l lg:pr-10 lg:pb-[clamp(28px,2.6vw,38px)] lg:pl-[clamp(20px,1.6vw,24px)] lg:pt-[clamp(40px,3.9vw,56px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <BracketLink to="/chi-sono" className="-mt-3 self-start">
        {HOME.explore}
      </BracketLink>
      <div className="flex flex-1 items-center justify-center py-10 lg:pl-[8%]">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <StatFigure value={stat.value} unit={stat.unit || undefined} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-end justify-between gap-6">
        <p aria-live="polite" className="font-display text-[clamp(1.1rem,0.85rem+0.6vw,1.45rem)] tracking-[-0.035em]">
          {stat.label}
        </p>
        <button type="button" onClick={() => setI((n) => (n + 1) % HOME.stats.length)} className="inline-flex min-h-10 items-center rounded-full px-1">
          <span className="sr-only">{isEn ? 'Next figure, ' : 'Figura successiva, '}</span>
          <ProgressRing value={(i + 1) / HOME.stats.length} label={`${i + 1}/${HOME.stats.length}`} tone="ink" />
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 2. Full-bleed photograph with the stacked project plates and a glass card.

function PhotoStage({ selected, setSelected }: ProjectSelection) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Two layers at two speeds: photo slow, word medium.
  const yPhoto = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const yWord = useTransform(scrollYProgress, [0, 1], ['12%', '-12%'])
  const [paused, setPaused] = useState(false)
  const front = featured[selected]
  const back = featured[(selected + 1) % featured.length]
  const n = selected
  const bringForward = () => setSelected((n) => (n + 1) % featured.length)
  useEffect(() => {
    if (reduced || paused) return
    const t = window.setInterval(() => setSelected((n) => (n + 1) % featured.length), 5200)
    return () => window.clearInterval(t)
  }, [reduced, paused, selected])
  return (
    <section ref={ref} aria-label={isEn ? 'Selected projects' : 'Progetti selezionati'} className="group relative h-[clamp(700px,66vw,960px)] overflow-hidden bg-concrete" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <motion.div style={reduced ? undefined : { y: yPhoto }} className="absolute -inset-y-[7%] inset-x-0">
        <Photo photo={front.cover} loading="eager" className="size-full" />
        {/* dark overlay for text readability, keeps image in color; fades on hover */}
        <div className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-30" style={OVERLAY_STYLE} />
      </motion.div>
      <motion.p
        aria-hidden
        style={reduced ? undefined : { y: yWord }}
        className="pointer-events-none absolute bottom-[5%] left-1/2 w-max max-w-[calc(100%-2.5rem)] -translate-x-[38%] font-display text-[clamp(3.6rem,1rem+11vw,12rem)] leading-[0.82] tracking-[-0.055em] text-white max-md:left-5 max-md:translate-x-0"
      >
        <span className="block pl-[0.3em]">{HOME.bigWord[0]}</span>
        <span className="block">{HOME.bigWord[1]}</span>
      </motion.p>
      <ProjectStack front={front} back={back} onBringForward={bringForward} className="absolute top-[4%] left-5 w-[min(76vw,340px)] md:left-[4.5%] md:w-[clamp(340px,36.5vw,525px)]" />
      <GlassCard className="absolute bottom-[34%] left-5 w-[min(calc(100%-2.5rem),400px)] p-4 md:bottom-auto md:left-[35.3%] md:top-[46%] md:w-[clamp(300px,27.7vw,400px)] md:p-5">
        <div className="flex items-start gap-4">
          <GeometricAvatar tone={n} size={44} className="rounded-[var(--radius-xs)]" />
          <p className="text-[13px] leading-snug text-white/90">
            {front.name} · {front.category} · {isEn ? 'Selected project' : 'Progetto selezionato'}
          </p>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <p className="flex items-baseline gap-3">
            <span className="font-figure text-[2.4rem] leading-none">{front.index}</span>
            <span className="text-[13px] text-white/90">{front.name}</span>
          </p>
          <Sparkline />
        </div>
      </GlassCard>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 3. Dark project showcase with a pager through the selected work.

function Showcase({ selected, setSelected }: ProjectSelection) {
  const i = selected
  const p = featured[i]
  const go = (d: number) => setSelected((n) => (n + d + featured.length) % featured.length)
  return (
    <section aria-labelledby="showcase-title" className="on-dark overflow-hidden bg-night text-white">
      <div className="container-page pt-6">
        <MetaRow
          items={[
            { label: isEn ? 'Project' : 'Progetto', value: p.name },
            { label: isEn ? 'Category' : 'Categoria', value: p.category },
            { label: isEn ? 'Type' : 'Tipo', value: isEn ? 'Selected project' : 'Progetto selezionato' },
            { label: isEn ? 'Studio' : 'Studio', value: SITE.name },
          ]}
        />
      </div>
      <div className="container-page relative grid min-h-[clamp(560px,52vw,760px)] gap-8 py-14 lg:block">
        <h2 id="showcase-title" className="relative z-0 font-display text-[clamp(3.25rem,0.5rem+11vw,12.5rem)] leading-[0.84] tracking-[-0.06em] wrap-anywhere">
          <AnimatePresence mode="wait">
            <motion.span key={p.slug} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="block text-silver">
              {p.name.split(' ').map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </motion.span>
          </AnimatePresence>
        </h2>
        <div className="relative lg:absolute lg:top-[19%] lg:right-[var(--pad)] lg:w-[60%]" style={{ ['--pad' as string]: 'clamp(20px, 4.4vw, 64px)' }}>
          <AnimatePresence mode="wait">
            <motion.div key={p.slug} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="group relative">
              <Photo photo={p.slug === 'dewlab' ? p.cover : (p.gallery[1] ?? p.cover)} className="aspect-[16/9] rounded-[var(--radius-lg)]" />
              {p.slug === 'dewlab' && (
                <div className="pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-30" style={OVERLAY_STYLE} />
              )}
              <p aria-hidden className="absolute right-[4%] bottom-[6%] font-display text-[clamp(1.5rem,1rem+1.6vw,2.6rem)] leading-[0.86] text-white">
                {HOME.bigWord[0]}
                <br />
                {HOME.bigWord[1]}
              </p>
            </motion.div>
          </AnimatePresence>
          <GlassCard className="mt-4 w-full lg:absolute lg:top-[16%] lg:-left-[18%] lg:mt-0 lg:w-[clamp(280px,24vw,350px)]">
            <div className="flex items-center justify-between text-[13px] text-white/90">
              <span>{isEn ? 'Project' : 'Progetto'} {String(i + 1).padStart(3, '0')}</span>
              <ProgressRing value={(i + 1) / featured.length} label={`${i + 1}/${featured.length}`} />
            </div>
            <p className="mt-3 flex items-start font-figure text-[clamp(2.8rem,2rem+2vw,3.6rem)] leading-none">{p.index}</p>
            <p className="mt-3 text-[12px] leading-snug text-white/85">
              {p.name} · {p.category}
            </p>
          </GlassCard>
        </div>
        <div className="relative flex flex-col gap-6 lg:absolute lg:bottom-14 lg:left-[clamp(20px,4.4vw,64px)] lg:max-w-[360px]">
          <p className="text-[14px] leading-relaxed text-white/85">
            {isEn
              ? `${p.name}: ${p.category.toLowerCase()} among the selected projects of ${SITE.name}.`
              : `${p.name}: ${p.category.toLowerCase()} tra i progetti selezionati ${SITE.name}.`}
          </p>
          <div className="flex items-center gap-4">
            <ProjectLink project={p} bracket tone="light" className="text-[13px]" />
          </div>
          <div className="flex gap-2">
            <IconButton tone="glass" aria-label={isEn ? 'Previous project' : 'Progetto precedente'} onClick={() => go(-1)}>
              <ArrowLeft className="size-4" />
            </IconButton>
            <IconButton tone="glass" aria-label={isEn ? 'Next project' : 'Progetto successivo'} onClick={() => go(1)}>
              <ArrowRight className="size-4" />
            </IconButton>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 4. Approach: statement, principle tags, a stat card and the client cluster.

function Approach() {
  const a = HOME.approach
  const [i, setI] = useState(0)
  const [pillar, setPillar] = useState<number | null>(0)
  const card = a.cards[i]
  const activeTag = pillar === null ? null : a.tags[pillar]
  return (
    <section aria-labelledby="approach-title" className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[34fr_66fr]">
        <div className="flex min-w-0 flex-col justify-between gap-12 px-5 pt-16 pb-12 sm:gap-14 md:px-10 lg:border-r lg:border-line lg:pl-[clamp(40px,4.4vw,64px)] lg:pr-10">
          <BracketLabel as="h2" className="self-start">
            <span id="approach-title">{a.label}</span>
          </BracketLabel>
          <div className="flex flex-col items-start gap-10 lg:items-center">
            <GlassCard tone="ash" className="w-[min(100%,270px)] p-5">
              <AnimatePresence mode="wait">
                <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="font-figure text-[3.6rem] leading-none">
                  {card.value}
                  {card.unit}
                </motion.p>
              </AnimatePresence>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[13px]">{card.label}</span>
                <button type="button" onClick={() => setI((n) => (n + 1) % a.cards.length)} className="-mr-2 inline-flex min-h-10 items-center rounded-full px-2">
                  <span className="sr-only">{isEn ? 'Next figure, ' : 'Figura successiva, '}</span>
                  <ProgressRing value={(i + 1) / a.cards.length} label={`${i + 1}/${String(a.cards.length).padStart(2, '0')}`} />
                </button>
              </div>
            </GlassCard>
            <ClientCluster />
          </div>
        </div>
        <div className="flex min-w-0 flex-col px-5 pt-14 md:px-10 lg:pl-12 lg:pr-[clamp(40px,4.4vw,64px)] lg:pt-16">
          <Reveal>
            <p className="max-w-[22ch] font-display text-[clamp(1.6rem,1.1rem+2vw,3.1rem)] leading-[1.08] tracking-[-0.04em] normal-case wrap-anywhere">
              {a.lead} <span className="text-ash">{a.rest}</span>
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label={isEn ? 'Method pillars' : 'Pilastri del metodo'}>
            {a.tags.map((t, n) => {
              const open = pillar === n
              return (
                <li key={t.label}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls="approach-pillar-body"
                    onClick={() => setPillar(open ? null : n)}
                    className={cx(
                      'cursor-pointer rounded-full transition-[opacity,transform] duration-[var(--duration-base)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink',
                      !open && 'opacity-70 hover:opacity-100',
                    )}
                  >
                    <Tag tone={t.tone}>{t.label}</Tag>
                  </button>
                </li>
              )
            })}
          </ul>
          <div id="approach-pillar-body" aria-live="polite" className="mt-4 min-h-[3.25rem] max-w-xl">
            <AnimatePresence mode="wait">
              {activeTag && (
                <motion.p key={pillar} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="text-[15px] leading-relaxed text-muted">
                  {activeTag.body}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          <div className="mt-16 -mr-5 border-t border-line pt-10 pb-12 md:-mr-10 lg:mt-auto lg:-mr-[clamp(40px,4.4vw,64px)]">
            <p className="font-display text-[clamp(1.1rem,0.85rem+0.6vw,1.45rem)] tracking-[-0.035em]">{a.bigLabel}</p>
            <StatFigure value={a.bigValue} size="lg" bar={false} className="mt-6" />
          </div>
        </div>
      </div>
    </section>
  )
}

function ClientCluster() {
  const a = HOME.approach
  return (
    <div className="relative h-[220px] w-full max-w-[260px]" role="group" aria-label={`${a.rating}, ${a.happy}`}>
      <GeometricAvatar tone={0} size={108} className="absolute top-2 left-2" />
      <GeometricAvatar tone={1} size={48} className="absolute top-14 right-4" />
      <GeometricAvatar tone={2} size={76} className="absolute bottom-0 left-[38%]" />
      <Tag tone="ink" size="sm" className="absolute top-0 right-6">
        {a.happy}
      </Tag>
      <Tag tone="ink" size="sm" className="absolute bottom-16 -left-2">
        {a.rating}
      </Tag>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 5. Per chi lavoro: self-assessment card that composes a WhatsApp message.

// Goal and status are option indexes of HOME.perChi, so the logic works in both languages.
function startService(goal: number, status: number) {
  const custom = isEn ? 'Custom websites & web apps (from 1,500 EUR)' : 'Siti web & web app su misura (da 1.500 €)'
  if (goal === 1 || goal === 2) return isEn ? 'Landing page (from 500 EUR)' : 'Landing page (da 500 €)'
  if (goal === 3) return isEn ? 'Visual identity & graphic design (from 600 EUR)' : 'Identità visiva & grafica (da 600 €)'
  if (goal === 4) return status === 0 ? custom : isEn ? 'Management of existing sites and CMS accounts (from 79 EUR/month)' : 'Gestione di siti e account CMS esistenti (da 79 €/mese)'
  if (status === 0) return custom
  if (status === 1) return isEn ? 'Managed website formula (from 1,500 EUR + 59 EUR/month)' : 'Formula “Sito Gestito” (da 1.500 € + 59 €/mese)'
  return isEn ? 'Strategic consulting & UX/UI (from 150 EUR)' : 'Consulenza strategica & UX/UI (da 150 €)'
}

function PerChi() {
  const p = HOME.perChi
  const [category, setCategory] = useState('')
  const [people, setPeople] = useState('')
  const [status, setStatus] = useState('')
  const [goal, setGoal] = useState('')
  const [nameCity, setNameCity] = useState('')
  const suggestion = goal ? startService(Number(goal), status ? Number(status) : -1) : null
  const message = (isEn
    ? [
        'Hi Teresa,',
        `I would like to talk about a project for my business${category ? ` (${category})` : ''}.`,
        people ? `We are: ${people}.` : '',
        status ? `Online situation: ${p.onlineStatus[Number(status)]}.` : '',
        goal ? `Goal: ${p.goals[Number(goal)]}.` : '',
        suggestion ? `Suggested starting service: ${suggestion}.` : '',
        nameCity ? `Business and city: ${nameCity}.` : '',
      ]
    : [
        'Ciao Teresa,',
        `vorrei parlarti di un progetto per la mia attività${category ? ` (${category})` : ''}.`,
        people ? `Siamo: ${people}.` : '',
        status ? `Situazione online: ${p.onlineStatus[Number(status)]}.` : '',
        goal ? `Obiettivo: ${p.goals[Number(goal)]}.` : '',
        suggestion ? `Servizio di partenza suggerito: ${suggestion}.` : '',
        nameCity ? `Attività e città: ${nameCity}.` : '',
      ])
    .filter(Boolean)
    .join(' ')
  const href = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
  return (
    <section aria-labelledby="per-chi-title" className="border-b border-line bg-paper">
      <div className="container-page grid grid-cols-1 gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <BracketLabel as="h2">
            <span id="per-chi-title">{p.label}</span>
          </BracketLabel>
          <h3 className="mt-6 font-display text-[clamp(2.1rem,1.4rem+3vw,4.25rem)] wrap-anywhere">
            <span className="block">{p.title[0]}</span>
            <span className="block text-ash">{p.title[1]}</span>
          </h3>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">{p.body}</p>
        </div>
        <GlassCard className="min-w-0 p-5 sm:p-6 md:p-8 [&_label.text-ink]:text-signal">
          <p className="font-display text-[1.5rem] tracking-[-0.03em] text-white">{isEn ? 'Self-assessment card' : 'Scheda di autovalutazione'}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-white/85">{isEn ? 'Five quick questions: we prepare the message and understand which service to start from.' : 'Cinque domande veloci: prepariamo il messaggio e capiamo da quale servizio partire.'}</p>
          <div className="mt-6 flex flex-col gap-4">
            <Field label={isEn ? 'Business category' : 'Categoria attività'}>
              {(a) => (
                <Select {...a} value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">{isEn ? 'Choose a category' : 'Scegli una categoria'}</option>
                  {p.businessTypes.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </Select>
              )}
            </Field>
            <Field label={isEn ? 'How many people work in your business?' : 'Quante persone lavorano nella tua attività?'}>
              {(a) => (
                <Select {...a} value={people} onChange={(e) => setPeople(e.target.value)}>
                  <option value="">{isEn ? 'Choose an answer' : 'Scegli una risposta'}</option>
                  {p.people.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </Select>
              )}
            </Field>
            <Field label={isEn ? 'What is your online situation today?' : 'Com’è la tua situazione online oggi?'}>
              {(a) => (
                <Select {...a} value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="">{isEn ? 'Choose an answer' : 'Scegli una risposta'}</option>
                  {p.onlineStatus.map((o, i) => (
                    <option key={o} value={i}>{o}</option>
                  ))}
                </Select>
              )}
            </Field>
            <Field label={isEn ? 'What is your main goal?' : 'Qual è il tuo obiettivo principale?'}>
              {(a) => (
                <Select {...a} value={goal} onChange={(e) => setGoal(e.target.value)}>
                  <option value="">{isEn ? 'Choose an answer' : 'Scegli una risposta'}</option>
                  {p.goals.map((o, i) => (
                    <option key={o} value={i}>{o}</option>
                  ))}
                </Select>
              )}
            </Field>
            <Field label={isEn ? 'Business name and city' : 'Nome attività e città'} optional>
              {(a) => <Input {...a} value={nameCity} onChange={(e) => setNameCity(e.target.value)} placeholder={isEn ? 'E.g. Sole ice cream shop, Macerata' : 'Es. Gelateria Sole, Macerata'} />}
            </Field>
            {suggestion && (
              <p className="rounded-[var(--radius-sm)] border border-white/20 bg-white/10 px-4 py-3 text-[14px] text-white">
                {isEn ? 'Starting service:' : 'Servizio di partenza:'} <strong className="font-semibold">{suggestion}</strong>
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <a href={href} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" onClick={() => trackWhatsAppCtaClick('home-self-assessment')} className={buttonClass('solid', 'md')}>
                {isEn ? 'Write to me on WhatsApp' : 'Scrivimi su WhatsApp'}
              </a>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 6. Home FAQ

function HomeFaq() {
  const f = HOME.faq
  return (
    <section aria-labelledby="home-faq" className="border-b border-line bg-paper">
      <div className="container-page grid grid-cols-1 gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="min-w-0">
          <BracketLabel as="h2">FAQ</BracketLabel>
          <h2 id="home-faq" className="mt-6 font-display text-[clamp(2.1rem,1.4rem+3vw,4.25rem)] wrap-anywhere">
            <span className="block">{f.title[0]}</span>
            <span className="block text-ash">{f.title[1]}</span>
          </h2>
          <BracketLink to="/faq" className="mt-8">
            {f.link}
          </BracketLink>
        </div>
        <Accordion items={FAQ_PREVIEW.map((q, i) => ({ id: `home-faq-${i}`, title: q.q, body: q.a }))} defaultOpen="home-faq-0" />
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// 7. Selected work and the closing call to action.

function SelectedWork() {
  return (
    <section aria-labelledby="selected-title" className="container-page py-20 md:py-28">
      <SectionHeading
        id="selected-title"
        title={HOME.selected.title}
        action={
          <div className="flex flex-wrap items-center gap-6">
            <BracketLink to="/demo">{HOME.selected.demosLink}</BracketLink>
            <BracketLink to="/contatti">{HOME.selected.link}</BracketLink>
          </div>
        }
      />
      <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08} className="min-w-0">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CallToAction() {
  const c = HOME.cta
  return (
    <section aria-labelledby="cta-title" className="bg-signal">
      <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h2 id="cta-title" className="min-w-0 font-display text-[clamp(2.4rem,1.2rem+6vw,7.5rem)] leading-[0.86] wrap-anywhere">
          <span className="block">{c.title[0]}</span>
          <span className="block text-ink/60">{c.title[1]}</span>
        </h2>
        <div className="flex min-w-0 flex-col items-start gap-6">
          <p className="max-w-md text-[17px] leading-relaxed">{c.body}</p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink to="/contatti" size="lg" iconRight={<ButtonArrow />}>
              {c.button}
            </ButtonLink>
            <a href={`mailto:${SITE.email}`} className="link-underline inline-flex min-h-10 max-w-full items-center text-[15px] font-medium wrap-anywhere">
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}