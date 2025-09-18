"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

const testimonials = [
  {
    id: 1,
    name: "Sarah Mwanza",
    text: "WUNM transformed my life. Down 15kg in 3 months! The personalized approach made all the difference.",
    rating: 5,
    program: "30-Day Bootcamp",
    image: "/placeholder.svg?height=100&width=100&text=SM",
  },
  {
    id: 2,
    name: "David Phiri",
    text: "Best fitness program in Lusaka. Kwesi is amazing! His expertise and motivation kept me going.",
    rating: 5,
    program: "Personal Training",
    image: "/placeholder.svg?height=100&width=100&text=DP",
  },
  {
    id: 3,
    name: "Grace Banda",
    text: "The meal plans are delicious and effective. I never felt like I was on a diet!",
    rating: 5,
    program: "Custom Meal Plans",
    image: "/placeholder.svg?height=100&width=100&text=GB",
  },
  {
    id: 4,
    name: "Michael Tembo",
    text: "Group sessions are so motivating! The energy and community support is incredible.",
    rating: 5,
    program: "Group Sessions",
    image: "/placeholder.svg?height=100&width=100&text=MT",
  },
  {
    id: 5,
    name: "Linda Mulenga",
    text: "Kwesi's nutrition coaching changed how I think about food. Sustainable and practical advice.",
    rating: 5,
    program: "Nutrition Coaching",
    image: "/placeholder.svg?height=100&width=100&text=LM",
  },
  {
    id: 6,
    name: "James Chanda",
    text: "From couch potato to marathon runner in 6 months. WUNM made the impossible possible!",
    rating: 5,
    program: "Personal Training",
    image: "/placeholder.svg?height=100&width=100&text=JC",
  },
  {
    id: 7,
    name: "Patricia Zulu",
    text: "The yoga sessions with Sarah are transformative. Mind, body, and spirit alignment.",
    rating: 5,
    program: "Yoga & Wellness",
    image: "/placeholder.svg?height=100&width=100&text=PZ",
  },
  {
    id: 8,
    name: "Robert Mwale",
    text: "Professional, knowledgeable, and results-driven. WUNM delivers on every promise.",
    rating: 5,
    program: "Strength Training",
    image: "/placeholder.svg?height=100&width=100&text=RM",
  },
]

export default function TestimonialsSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [itemsPerSlide, setItemsPerSlide] = useState(3)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const maxSlides = Math.ceil(testimonials.length / itemsPerSlide)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides)
  }, [maxSlides])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides)
  }, [maxSlides])

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    // Resume auto-play after 5 seconds
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerSlide(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerSlide(2)
      } else {
        setItemsPerSlide(3)
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      nextSlide()
    }, 4000)

    return () => clearInterval(timer)
  }, [nextSlide, isAutoPlaying])

  const getCurrentTestimonials = () => {
    const startIndex = currentSlide * itemsPerSlide
    return testimonials.slice(startIndex, startIndex + itemsPerSlide)
  }

  const handlePrevClick = () => {
    setIsAutoPlaying(false)
    prevSlide()
    // Resume auto-play after 5 seconds
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  const handleNextClick = () => {
    setIsAutoPlaying(false)
    nextSlide()
    // Resume auto-play after 5 seconds
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Success Stories</h2>
          <p className="text-xl text-gray-600 mb-8">Real results from real people</p>
          <Button
            asChild
            variant="outline"
            className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent"
          >
            <Link href="/testimonials">View All Stories</Link>
          </Button>
        </div>

        <div className="relative">
          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
            {getCurrentTestimonials().map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-lg h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-red-600">{testimonial.program}</p>
                    </div>
                  </div>

                  <div className="flex justify-start mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-gray-600 italic flex-grow">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-lg hover:bg-gray-50"
            onClick={handlePrevClick}
            disabled={maxSlides <= 1}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-lg hover:bg-gray-50"
            onClick={handleNextClick}
            disabled={maxSlides <= 1}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Slide Indicators */}
          {maxSlides > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: maxSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide ? "bg-red-600" : "bg-gray-300"
                  }`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
