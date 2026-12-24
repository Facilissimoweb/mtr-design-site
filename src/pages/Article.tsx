import { ArrowLeft, Link2 } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { BracketLabel, BracketLink } from '../components/BracketLink'
import { Button, ButtonArrow, ButtonLink } from '../components/Button'
import { Tag } from '../components/Chip'
import { Photo } from '../components/Photo'
import { useToast } from '../components/Toast'
import { POSTS } from '../content'
import { formatDate } from '../lib/format'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function Article() {
  const { slug } = useParams()
  const post = POSTS.find((p) => p.slug === slug)
  useDocumentTitle(post?.title ?? (isEn ? 'Page not found' : 'Pagina non trovata'), post?.excerpt)
  const toast = useToast()
  if (!post) return <NotFound />
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const share = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast(isEn ? 'Link copied' : 'Link copiato')
    } catch {
      toast(isEn ? 'Copy the address from the browser bar' : 'Copia l’indirizzo dalla barra del browser')
    }
  }
  return (
    <article>
      <header className="container-page pt-12 pb-10 md:pt-16">
        <Link to="/blog" className="link-underline inline-flex min-h-10 items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> {isEn ? 'Blog & News' : 'Blog & News'}
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-muted">
          <Tag tone="outline" size="sm">
            {post.category}
          </Tag>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} {isEn ? 'min read' : 'minuti di lettura'}</span>
          <span>{post.author}</span>
        </div>
        <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.15rem,1.2rem+4.5vw,5.5rem)] leading-[0.92] text-balance normal-case tracking-[-0.04em] wrap-anywhere">{post.title}</h1>
        <div className="mt-6 flex flex-wrap gap-2">
          {post.topics.map((t) => (
            <Tag key={t} tone="mist" size="sm">
              {t}
            </Tag>
          ))}
        </div>
      </header>
      <div className="container-page">
        <Photo photo={post.photo} grade className="aspect-[21/9] rounded-[var(--radius-lg)]" />
      </div>
      <div className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_2fr]">
        <aside className="flex min-w-0 flex-col items-start gap-4">
          <BracketLabel>{post.author}</BracketLabel>
          <Button variant="outline" size="sm" icon={<Link2 className="size-4" aria-hidden />} onClick={copy}>
            {isEn ? 'Copy link' : 'Copia link'}
          </Button>
        </aside>
        <div className="min-w-0 max-w-2xl">
          <p className="font-display text-[clamp(1.35rem,1.2rem+1vw,2.1rem)] leading-[1.15] tracking-[-0.035em] normal-case">{post.excerpt}</p>
          <div className="mt-8 space-y-6 text-[17px] leading-[1.7] text-ink-2 sm:text-[18px]">
            {post.body.map((b) => (
              <p key={b.slice(0, 24)}>{b}</p>
            ))}
          </div>
          <div className="mt-10 border-t border-line pt-8">
            <p className="label-track text-muted">{isEn ? 'Share' : 'Condividi'}</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {share.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="round inline-flex h-10 items-center rounded-full border border-line-strong px-4 text-[14px] font-medium text-ink transition-colors hover:border-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <section aria-labelledby="piu-dal-blog" className="border-t border-line">
        <div className="container-page flex flex-wrap items-end justify-between gap-x-6 gap-y-6 py-16">
          <div className="min-w-0">
            <p className="label-track text-muted">MTR Design</p>
            <h2 id="piu-dal-blog" className="mt-4 font-display text-[clamp(1.8rem,1.5rem+1.5vw,3rem)] wrap-anywhere">
              {isEn ? 'Have a project in mind?' : 'Hai un progetto in mente?'}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <ButtonLink to="/contatti" size="lg" iconRight={<ButtonArrow />}>
              Parliamone
            </ButtonLink>
            <BracketLink to="/blog">{isEn ? 'All articles' : 'Tutti gli articoli'}</BracketLink>
          </div>
        </div>
      </section>
    </article>
  )
}
