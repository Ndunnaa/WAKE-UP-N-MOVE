"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    type: "image",
    image: "/placeholder.svg?height=800&width=1920&text=WUNMerch+Coming+Soon",
    alt: "WUNMerch Coming Soon",
    content: {
      heading: "WUNM Brand",
      subheading: "Coming Soon",
      text: "Premium fitness apparel and accessories designed for the modern athlete",
      button: {
        text: "Get Notified",
        href: "/notify",
      },
    },
  },
  {
    id: 2,
    type: "video",
    video: "/placeholder-video.mp4",
    poster: "/placeholder.svg?height=800&width=1920&text=WUNMerch+Video+Preview",
    alt: "WUNMBrand Video Preview",
    content: {
      heading: "Behind the Brand",
      subheading: "Watch the Story",
      text: "Discover the inspiration and craftsmanship behind WUNMerch",
      button: {
        text: "Learn More",
        href: "/wunmbrand",
      },
    },
  },
]

export default function WUNMBrandSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      nextSlide()
    }, 6000) // Longer interval for video content

    return () => clearInterval(timer)
  }, [nextSlide, isAutoPlaying])

  // Handle video autoplay when slide becomes active
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (currentSlide === 1) {
      // Video slide is active
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
              video.play().catch(() => {
                // Handle autoplay failure gracefully
                setIsVideoPlaying(false)
              })
            } else {
              video.pause()
              setIsVideoPlaying(false)
            }
          })
        },
        { threshold: 0.5 },
      )

      if (sectionRef.current) {
        observer.observe(sectionRef.current)
      }

      return () => observer.disconnect()
    } else {
      // Not on video slide, pause video
      video.pause()
      setIsVideoPlaying(false)
    }
  }, [currentSlide])

  const handlePrevClick = () => {
    setIsAutoPlaying(false)
    prevSlide()
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  const handleNextClick = () => {
    setIsAutoPlaying(false)
    nextSlide()
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  const toggleVideoPlay = async () => {
    const video = videoRef.current
    if (!video) return

    try {
      if (isVideoPlaying) {
        video.pause()
        setIsVideoPlaying(false)
      } else {
        await video.play()
        setIsVideoPlaying(true)
      }
    } catch (error) {
      console.warn("Video play failed:", error)
      setIsVideoPlaying(false)
    }
  }

  const renderSlideContent = (slide: (typeof slides)[0]) => {
    const { content } = slide

    return (
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight leading-tight">
            {content.heading}
          </h2>
          <p className="text-2xl md:text-3xl lg:text-4xl mb-4 font-light text-red-400">{content.subheading}</p>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">{content.text}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 px-8 py-3 text-lg">
              <Link href={content.button.href}>{content.button.text}</Link>
            </Button>

            {slide.type === "video" && (
              <Button
                onClick={toggleVideoPlay}
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent px-8 py-3 text-lg"
              >
                {isVideoPlaying ? (
                  <>
                    <Pause className="mr-2 h-5 w-5" />
                    Pause Video
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-5 w-5" />
                    Play Video
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {slide.type === "image" ? (
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
          ) : (
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              muted
              loop
              playsInline
              preload="metadata"
              poster={slide.poster}
              onPlay={() => setIsVideoPlaying(true)}
              onPause={() => setIsVideoPlaying(false)}
              onError={() => setIsVideoPlaying(false)}
            >
              <source src={slide.video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          {renderSlideContent(slide)}

          {/* Slide Indicator */}
          <div className="absolute bottom-8 left-8 z-10 text-white">
            <p className="text-sm md:text-base font-medium opacity-90">
              {slide.type === "image" ? "Coming Soon Announcement" : "Brand Story Video"}
            </p>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="sm"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 backdrop-blur-sm"
        onClick={handlePrevClick}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 backdrop-blur-sm"
        onClick={handleNextClick}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Slide Dots */}
      <div className="absolute bottom-4 right-4 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>

      {/* Progress Bar for Auto-play */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
        <div
          className="h-full bg-red-600 transition-all duration-100"
          style={{
            width: isAutoPlaying ? "100%" : "0%",
            animation: isAutoPlaying ? "progress 6s linear infinite" : "none",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  )
}
