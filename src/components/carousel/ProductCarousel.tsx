import type { ReactNode } from 'react'
import type { Product } from '../../data/products'
import { ProductCard } from '../cards/ProductCard'
import { Carousel } from './Carousel'

export function ProductCarousel({ products, header }: { products: Product[]; header?: ReactNode }) {
  return (
    <Carousel label="Featured products" header={header} slideClassName="w-[86%] sm:w-[60%] md:w-[46%] lg:w-[34%] xl:w-[31%]">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </Carousel>
  )
}
