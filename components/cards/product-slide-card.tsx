import Image from "next/image"
import Link from "next/link"

export interface ProductSlide {
  id: number
  title: string
  description: string
  price: string
  image: string
  isNew?: boolean
}

interface ProductSlideCardProps {
  slide: ProductSlide
}

export default function ProductSlideCard({ slide }: ProductSlideCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gray-50 p-6 transition-all duration-300 hover:shadow-lg">
      {/* New Badge */}
      {slide.isNew && (
        <div className="absolute right-4 top-4 z-10 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
          NEW
        </div>
      )}

      {/* Product Image */}
      <div className="relative mb-4 aspect-square overflow-hidden rounded-xl">
        <Image
          src={slide.image || "/placeholder.svg"}
          alt={slide.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Rating and Price Row */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-xs text-yellow-400">
              ★
            </span>
          ))}
          <span className="text-xs text-gray-500">(750)</span>
        </div>
        <span className="text-lg font-bold">{slide.price}</span>
      </div>

      {/* Product Title */}
      <h3 className="mb-1 text-sm font-bold uppercase tracking-wider">{slide.title}</h3>

      {/* Product Description */}
      <p className="mb-4 text-sm text-gray-600">{slide.description}</p>

      {/* CTA Button */}
      <Link
        href={`/product/${slide.id}`}
        className="block w-full rounded-full border-2 border-black py-3 text-center text-sm font-medium transition-colors hover:bg-black hover:text-white"
      >
        BUY {slide.title.toUpperCase()} - {slide.price}
      </Link>
    </div>
  )
}
