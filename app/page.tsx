import Header from "@/components/header"
import HeroSlideshow from "@/components/hero-slideshow"
import MobileCarousel from "@/components/mobile-carousel"
import ProductSlideCard, { type ProductSlide } from "@/components/cards/product-slide-card"
import FullWidthVideoSection from "@/components/full-width-video-section"
import YSLScrollPrograms from "@/components/ysl-scroll-programs"

const sampleSlides: ProductSlide[] = [
  {
    id: 1,
    title: "PROTEIN POWDER",
    description: "Premium whey protein blend",
    price: "$45.00",
    image: "/placeholder.svg?height=400&width=400&text=Protein",
    isNew: true,
  },
  {
    id: 2,
    title: "WORKOUT TEE",
    description: "Moisture-wicking performance shirt",
    price: "$28.00",
    image: "/placeholder.svg?height=400&width=400&text=Shirt",
  },
  {
    id: 3,
    title: "WATER BOTTLE",
    description: "Insulated stainless steel bottle",
    price: "$24.00",
    image: "/placeholder.svg?height=400&width=400&text=Bottle",
  },
]

export default function HomePage() {
  return (
    <main>
      <Header />

      {/* Hero Section */}
      <HeroSlideshow />

      {/* Featured Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="text-2xl font-bold tracking-wider">FEATURED</h2>
          <a href="/shop" className="text-sm text-gray-600 underline hover:text-gray-900">
            View all
          </a>
        </div>

       {/* Mobile: Swiper Carousel */}
        <div className="block sm:hidden">
          <MobileCarousel
            items={sampleSlides.map((slide) => ({
              id: slide.id,
              element: <ProductSlideCard slide={slide} />,
            }))}
          />
        </div>

        {/* Grid for larger screens */}
        <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleSlides.map((slide) => (
            <ProductSlideCard key={slide.id} slide={slide} />
          ))}
        </div>
      </section>

      {/* Full-width video section */}
      <FullWidthVideoSection />

      {/* YSL-style scroll programs */}
      <YSLScrollPrograms />
    </main>
  )
}
