import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import type { Product } from '../../data/products'
import { CoverArt } from '../common/CoverArt'
import { LiquidCard } from '../common/LiquidCard'

export function ProductCard({ product }: { product: Product }) {
  return (
    <LiquidCard as="article" className="flex h-full flex-col">
      <div className="relative m-3 mb-0 aspect-[16/11] overflow-hidden rounded-[1.5rem]">
        {product.image ? (
          <img src={product.image} alt={`${product.name} preview`} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <CoverArt seed={product.art + 10} className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-liquid)] group-hover/card:scale-105" />
        )}
        <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-violet">{product.category}</span>
        {product.sample && <span className="absolute top-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-white uppercase">Sample</span>}
      </div>
      <div className="relative flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[1.3rem] font-bold tracking-[-0.02em]">
          <Link to={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{product.description}</p>
        <ul className="mt-5 space-y-2">
          {product.capabilities.slice(0, 3).map((c, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-ink/85">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-magenta" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-violet">
          Explore Product
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/card:rotate-45" aria-hidden />
        </span>
      </div>
    </LiquidCard>
  )
}
