import type { ReactNode } from 'react'
import type { BlogPost } from '../../data/blogs'
import { BlogCard } from '../cards/BlogCard'
import { Carousel } from './Carousel'

export function BlogCarousel({ posts, header, label = 'Latest insights' }: { posts: BlogPost[]; header?: ReactNode; label?: string }) {
  return (
    <Carousel label={label} header={header} slideClassName="w-[86%] sm:w-[58%] md:w-[46%] lg:w-[32%]">
      {posts.map((p) => (
        <BlogCard key={p.slug} post={p} />
      ))}
    </Carousel>
  )
}
