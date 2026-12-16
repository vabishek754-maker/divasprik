import type { BlogPost } from '../../data/blogs'
import { BlogCarousel } from './BlogCarousel'

export function RelatedArticles({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return null
  return (
    <BlogCarousel
      posts={posts}
      label="Related articles"
      header={
        <div>
          <p className="t-eyebrow">Keep reading</p>
          <h2 className="t-h2 mt-3">Related articles</h2>
        </div>
      }
    />
  )
}
