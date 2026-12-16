import { Mail, PenLine } from 'lucide-react'
import { SEO } from '../seo/SEO'
import { routeMeta } from '../seo/routeMeta'
import { breadcrumbLd } from '../seo/structuredData'
import { getCategories, getFeaturedPosts, getPosts } from '../services/blogService'
import { PageHero } from '../components/sections/shared/PageHero'
import { FeaturedArticle } from '../components/sections/blogs/FeaturedArticle'
import { BlogListing } from '../components/sections/blogs/BlogListing'
import { BlogCarousel } from '../components/carousel/BlogCarousel'
import { ScrollReveal } from '../components/animations/ScrollReveal'
import { Button } from '../components/common/Button'
import { COMPANY } from '../lib/constants'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blogs', path: '/blogs' },
]

export default function Blogs() {
  const m = routeMeta.blogs
  const posts = getPosts()
  const featured = getFeaturedPosts()
  const lead = featured[0]

  return (
    <>
      <SEO title={m.title} description={m.description} path={m.path} jsonLd={[breadcrumbLd(crumbs)]} />
      <PageHero
        layout="center"
        crumbs={crumbs}
        eyebrow="Divasprik insights"
        title={[{ text: 'Insights for an' }, { text: 'Intelligent Future.', className: 'serif-accent text-gradient' }]}
        description="Perspectives on artificial intelligence, enterprise software, workflow automation, emerging technologies and digital transformation."
      />

      {posts.length === 0 ? (
        <section className="pb-16" aria-label="Articles">
          <div className="container-x">
            <ScrollReveal variant="scale">
              <div className="glass-tint mx-auto flex max-w-3xl flex-col items-center rounded-[var(--radius-5xl)] p-10 text-center sm:p-16">
                <span className="bg-brand inline-flex h-16 w-16 items-center justify-center rounded-3xl text-white shadow-[var(--shadow-glow)]">
                  <PenLine className="h-7 w-7" aria-hidden />
                </span>
                <h2 className="t-h3 mt-7">Our first articles are on the way.</h2>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">
                  We are preparing practical insights on applied AI, intelligent automation and enterprise engineering. Have a topic you would like us to cover? Let us know.
                </p>
                <Button href={`mailto:${COMPANY.email}?subject=Blog%20topic%20suggestion`} className="mt-8" icon={<Mail className="h-4 w-4" />}>
                  Suggest a topic
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ) : (
        <>
          {lead && (
            <section className="pb-12" aria-label="Featured article">
              <div className="container-x">
                <ScrollReveal variant="scale">
                  <FeaturedArticle post={lead} />
                </ScrollReveal>
              </div>
            </section>
          )}

          {featured.length > 1 && (
            <section className="py-12" aria-label="Featured articles">
              <div className="container-x">
                <BlogCarousel
                  posts={featured.slice(1).concat(posts.filter((p) => !featured.includes(p))).slice(0, 6)}
                  label="Featured articles"
                  header={
                    <div>
                      <p className="t-eyebrow">Editor&rsquo;s picks</p>
                      <h2 className="t-h2 mt-3">Featured reading</h2>
                    </div>
                  }
                />
              </div>
            </section>
          )}

          <section className="py-16 sm:py-24" aria-labelledby="all-articles">
            <div className="container-x">
              <h2 id="all-articles" className="t-h2 mb-10">
                All articles
              </h2>
              <BlogListing posts={posts} categories={getCategories()} />
            </div>
          </section>
        </>
      )}
    </>
  )
}
