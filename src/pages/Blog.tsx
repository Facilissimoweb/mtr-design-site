import { PageHeader } from '../components/PageHeader'
import { PostCard } from '../components/PostCard'
import { BLOG, POSTS } from '../content'
import { isEn } from '../lib/i18n'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Blog() {
  useDocumentTitle(isEn ? 'Blog & News' : 'Blog & News', isEn ? 'Ideas, notes and news on design, digital experiences and artificial intelligence from MTR Design.' : 'Idee, appunti e novità su design, esperienze digitali e intelligenza artificiale da MTR Design.')
  return (
    <>
      <PageHeader eyebrow={BLOG.eyebrow} title={BLOG.title as [string, string]} intro={BLOG.intro} />
      <section aria-label={isEn ? 'Articles' : 'Articoli'} className="container-page py-12">
        <PostCard post={POSTS[0]} size="lg" className="mt-10" />
      </section>
    </>
  )
}
