"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

const slides = [
  {
    src: "/images/hero-background.jpg",
    alt: "athlete training in gym",
    eyebrow: "TRAIN SMARTER",
    title: "LEVEL UP YOUR STRENGTH",
    cta: { href: "/book", label: "BOOK NOW" },
  },
  {
    src: "/images/meal-plan.jpg",
    alt: "WUNM meal plans showcase",
    eyebrow: "MEAL PLANS",
    title: "BOOK 3 SESSIONS, GET A FREE MEAL PLAN",
    cta: { href: "/programs", label: "VIEW PROGRAMS" },
  },
{
    src: "/images/fashion.jpg",
    alt: "WUNM Brand announcement",
    eyebrow: "THE WUNM BRAND ",
    title: "FASION MEETS FITNESS -Coming Soon",
    
  },

]

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    timeoutRef.current = window.setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 6000)
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [index])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <Image
            src={slide.src || "/placeholder.svg"}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />

          {/* Hero Content - Left Aligned */}
          <div className="absolute left-4 bottom-20 max-w-lg text-white sm:left-12 sm:bottom-20">
            <p className="mb-3 text-sm font-medium tracking-[0.2em] text-white/90">{slide.eyebrow}</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-wide sm:text-6xl">{slide.title}</h1>
           {slide.cta && (
 <Link
  href={slide.cta.href}
  className="inline-block bg-white text-black font-semibold tracking-wide text-sm px-6 py-3 rounded-md shadow-md hover:bg-gray-100 transition"
>
  {slide.cta.label}
</Link>

)}

          </div>
        </div>
      ))}

     

      {/* Slide Indicators - Bottom Right */}
      <div className="absolute bottom-6 right-8 flex gap-2 sm:right-12">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full transition-colors ${i === index ? "bg-white" : "bg-white/50"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
