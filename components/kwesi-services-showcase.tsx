"use client"

import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Target, Star, ArrowRight, Dumbbell, Camera, Handshake, X, MessageCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const serviceCategories = [
  {
    id: "training",
    name: "Personal Training",
    icon: Dumbbell,
    color: "bg-red-600", // Changed to red for consistency
    description: "1-on-1 fitness coaching",
  },
  {
    id: "content",
    name: "Content Creation",
    icon: Camera,
    color: "bg-red-600", // Changed to red for consistency
    description: "Professional fitness content",
  },
  {
    id: "partnerships",
    name: "Brand Partnerships",
    icon: Handshake,
    color: "bg-red-600", // Changed to red for consistency
    description: "Modeling & collaborations",
  },
]

const services = {
  training: [
    {
      id: 1,
      title: "Strength & Conditioning",
      description:
        "Personalized strength training programs designed to build muscle, increase power, and improve overall athletic performance with proper form and technique.",
      duration: "60 min sessions",
      intensity: "Customizable",
      location: "Partner Gyms/Home",
      price: "ZMW 120/session",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.9,
      reviews: 87,
      badge: "Most Popular",
    },
    {
      id: 2,
      title: "Weight Loss Coaching",
      description:
        "Comprehensive weight loss program combining cardio, strength training, and nutrition guidance for sustainable fat loss and body transformation.",
      duration: "45-60 min sessions",
      intensity: "Progressive",
      location: "Flexible",
      price: "ZMW 100/session",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.8,
      reviews: 124,
      badge: "Results Guaranteed",
    },
  ],
  content: [
    {
      id: 3,
      title: "Fitness Photography",
      description:
        "Professional fitness photography for personal branding, social media content, and marketing materials. High-quality images that showcase your fitness journey.",
      duration: "2-4 hour shoots",
      intensity: "Professional",
      location: "Studio/Outdoor",
      price: "$300/shoot",
      image: "/placeholder.svg?height=300&width=400&query=fitness photography, professional photoshoot",
      rating: 4.9,
      reviews: 56,
      badge: "Portfolio Ready",
    },
    {
      id: 4,
      title: "Workout Video Production",
      description:
        "Custom workout video content for brands, apps, or personal use. Professional production with proper lighting, angles, and exercise demonstrations.",
      duration: "Full day production",
      intensity: "Professional",
      location: "Studio/Gym",
      price: "$800/project",
      image: "/placeholder.svg?height=300&width=400&query=workout video production, camera, gym",
      rating: 4.7,
      reviews: 34,
      badge: "Broadcast Quality",
    },
  ],
  partnerships: [
    {
      id: 5,
      title: "Brand Ambassador",
      description:
        "Long-term brand partnerships representing fitness, lifestyle, and wellness brands across social media platforms and marketing campaigns.",
      duration: "3-12 months",
      intensity: "Ongoing",
      location: "Various",
      price: "Custom rates",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.9,
      reviews: 23,
      badge: "Trusted Partner",
    },
    {
      id: 6,
      title: "Campaign Modeling",
      description:
        "Professional fitness modeling for advertising campaigns, product launches, and brand photoshoots. Experience with major fitness and lifestyle brands.",
      duration: "1-3 days",
      intensity: "Professional",
      location: "On-location",
      price: "$500-2000/day",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.8,
      reviews: 41,
      badge: "Industry Pro",
    },
  ],
}

export default function KwesiServicesShowcase() {
  const [activeCategory, setActiveCategory] = useState("training")
  const [showPopup, setShowPopup] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const lastServiceRef = useRef<HTMLDivElement>(null)
  const [touchStartX, setTouchStartX] = useState(0)
  const [touchEndX, setTouchEndX] = useState(0)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setShowPopup(true)
            }, 2000)
          }
        })
      },
      { threshold: 0.5 },
    )

    if (lastServiceRef.current) {
      observer.observe(lastServiceRef.current)
    }

    return () => observer.disconnect()
  }, [activeCategory])

  const currentServices = services[activeCategory as keyof typeof services]
  const lastServiceIndex = currentServices.length - 1

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % currentServices.length)
  }, [currentServices.length])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + currentServices.length) % currentServices.length)
  }, [currentServices.length])

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index)
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.touches[0].clientX)
  }

  const handleTouchEnd = () => {
    const threshold = 50 // Minimum swipe distance
    if (touchStartX - touchEndX > threshold) {
      nextSlide()
    } else if (touchStartX - touchEndX < -threshold) {
      prevSlide()
    }
  }

  return (
    <section className="py-16 md:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">My Services</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From personal training to content creation and brand partnerships, I offer comprehensive services to help
            you achieve your fitness goals and grow your brand.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          {serviceCategories.map((category) => {
            const IconComponent = category.icon
            return (
              <Button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id)
                  setCurrentSlide(0) // Reset slide when changing category
                }}
                variant={activeCategory === category.id ? "default" : "outline"}
                size="lg"
                className={`flex items-center gap-3 px-6 py-4 h-auto ${
                  activeCategory === category.id
                    ? `${category.color} hover:opacity-90 text-white`
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold">{category.name}</div>
                  <div className="text-xs opacity-80">{category.description}</div>
                </div>
              </Button>
            )
          })}
        </div>

        {/* Services Display */}
        {isMobile ? (
          // Mobile Slideshow
          <div
            className="relative mb-12"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {currentServices.map((service, index) => (
                  <div
                    key={service.id}
                    className="w-full flex-shrink-0 px-2"
                    ref={index === lastServiceIndex ? lastServiceRef : null}
                  >
                    <Card className="border-0 shadow-lg overflow-hidden">
                      <div className="relative">
                        <Image
                          src={service.image || "/placeholder.svg"}
                          alt={service.title}
                          width={400}
                          height={300}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-600 hover:bg-red-700 text-white px-3 py-1">{service.badge}</Badge>
                        </div>
                        <div className="absolute bottom-4 right-4 flex items-center text-white bg-black/50 rounded-full px-3 py-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="text-sm font-medium">{service.rating}</span>
                          <span className="text-xs text-gray-300 ml-1">({service.reviews})</span>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.description}</p>

                        {/* Service Details */}
                        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{service.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <Target className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{service.intensity}</span>
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{service.location}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-lg font-bold text-red-600">{service.price}</span>
                          </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex gap-2">
                          <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 flex-1">
                            <Link href={`/book?service=${service.id}`}>Book Now</Link>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent flex-1"
                          >
                            <Link href={`/contact?service=${service.id}`}>Quote</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {currentServices.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? "bg-red-600 w-6" : "bg-gray-300"
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          // Desktop Grid
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {currentServices.map((service, index) => (
              <Card
                key={service.id}
                ref={index === lastServiceIndex ? lastServiceRef : null}
                className="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-600 hover:bg-red-700 text-white px-3 py-1">{service.badge}</Badge>
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center text-white bg-black/50 rounded-full px-3 py-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-sm font-medium">{service.rating}</span>
                    <span className="text-xs text-gray-300 ml-1">({service.reviews})</span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{service.description}</p>

                  {/* Service Details */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-red-600 mr-2" />
                      <span className="text-gray-700">{service.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Target className="h-4 w-4 text-red-600 mr-2" />
                      <span className="text-gray-700">{service.intensity}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-red-600 mr-2" />
                      <span className="text-gray-700">{service.location}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xl font-bold text-red-600">{service.price}</span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-2">
                    <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 flex-1">
                      <Link href={`/book?service=${service.id}`}>Book Now</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent"
                    >
                      <Link href={`/contact?service=${service.id}`}>
                        Get Quote
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Bottom Chatbot-style Popup */}
        {showPopup && (
          <div className="fixed bottom-4 right-4 z-50 max-w-sm w-full mx-4 sm:mx-0">
            <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4 animate-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="h-5 w-5 text-red-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-sm text-gray-900">Need help choosing?</h4>
                    <button
                      onClick={() => setShowPopup(false)}
                      className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                    Not sure which service fits your needs? Let's chat and find the perfect solution for you.
                  </p>

                  <div className="flex gap-2">
                    <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 text-xs px-3 py-1 h-7">
                      <Link href="/contact" onClick={() => setShowPopup(false)}>
                        Get Help
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowPopup(false)}
                      className="text-xs px-2 py-1 h-7 text-gray-500 hover:text-gray-700"
                    >
                      Later
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
