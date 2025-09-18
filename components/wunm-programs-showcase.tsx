"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Target, Star, ArrowRight, Dumbbell, Heart, Zap, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { useIsMobile } from "@/hooks/use-mobile" // Assuming this hook is available

const programCategories = [
  {
    id: "strength",
    name: "Strength Training",
    icon: Dumbbell,
    color: "bg-blue-600",
    description: "Build muscle and increase power",
  },
  {
    id: "cardio",
    name: "Cardio & HIIT",
    icon: Zap,
    color: "bg-orange-600",
    description: "Burn fat and improve endurance",
  },
  {
    id: "wellness",
    name: "Wellness & Recovery",
    icon: Heart,
    color: "bg-green-600",
    description: "Mental health and recovery focus",
  },
]

const programs = {
  strength: [
    {
      id: 1,
      title: "PowerBuilder Program",
      description:
        "Advanced strength training combining powerlifting and bodybuilding techniques for maximum muscle growth and strength gains.",
      duration: "12 Weeks",
      intensity: "Advanced",
      participants: "Small Group",
      price: "ZMW 1,200",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.9,
      reviews: 87,
      badge: "Most Popular",
    },
    {
      id: 2,
      title: "Functional Strength",
      description:
        "Real-world strength training focusing on movement patterns that improve daily life activities and athletic performance.",
      duration: "8 Weeks",
      intensity: "Intermediate",
      participants: "Group Class",
      price: "ZMW 800",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.8,
      reviews: 124,
      badge: "Beginner Friendly",
    },
  ],
  cardio: [
    {
      id: 3,
      title: "HIIT Inferno",
      description:
        "High-intensity interval training that maximizes calorie burn and improves cardiovascular fitness in minimal time.",
      duration: "6 Weeks",
      intensity: "High",
      participants: "Group Class",
      price: "ZMW 600",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.7,
      reviews: 156,
      badge: "Fat Burner",
    },
    {
      id: 4,
      title: "Cardio Conditioning",
      description:
        "Comprehensive cardiovascular training program designed to build endurance and improve heart health.",
      duration: "10 Weeks",
      intensity: "Medium",
      participants: "Group Class",
      price: "ZMW 750",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.6,
      reviews: 98,
      badge: "Heart Healthy",
    },
  ],
  wellness: [
    {
      id: 5,
      title: "Mind-Body Balance",
      description:
        "Holistic program combining yoga, meditation, and mindfulness practices for complete mental and physical wellness.",
      duration: "8 Weeks",
      intensity: "Low",
      participants: "Small Group",
      price: "ZMW 500",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.9,
      reviews: 203,
      badge: "Stress Relief",
    },
    {
      id: 6,
      title: "Recovery & Mobility",
      description:
        "Specialized program focusing on injury prevention, mobility improvement, and active recovery techniques.",
      duration: "6 Weeks",
      intensity: "Low",
      participants: "1-on-1",
      price: "ZMW 900",
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.8,
      reviews: 67,
      badge: "Injury Prevention",
    },
  ],
}

export default function WUNMProgramsShowcase() {
  const [activeCategory, setActiveCategory] = useState("strength")
  const [currentSlide, setCurrentSlide] = useState(0)
  const isMobile = useIsMobile() // Use the hook to determine mobile view
  const imageRefs = useRef<(HTMLImageElement | null)[]>([])

  const currentPrograms = programs[activeCategory as keyof typeof programs]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % currentPrograms.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + currentPrograms.length) % currentPrograms.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    imageRefs.current = imageRefs.current.slice(0, currentPrograms.length);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scale-105");
            entry.target.classList.remove("scale-100");
          } else {
            entry.target.classList.remove("scale-105");
            entry.target.classList.add("scale-100");
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the image is visible
    );

    imageRefs.current.forEach((img) => {
      if (img) {
        observer.observe(img);
      }
    });

    return () => {
      imageRefs.current.forEach((img) => {
        if (img) {
          observer.unobserve(img);
        }
      });
    };
  }, [activeCategory, currentPrograms.length]);

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">WUNM Training Programs</h2>
          {/* Removed paragraph */}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          {programCategories.map((category) => {
            const IconComponent = category.icon
            return (
              <Button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id)
                  setCurrentSlide(0) // Reset slide when category changes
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

        {isMobile ? (
          // Mobile Slideshow Layout
          <div className="relative max-w-2xl mx-auto">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {currentPrograms.map((program, index) => (
                  <div key={program.id} className="w-full flex-shrink-0 px-2">
                    <Card
                      className="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                    >
                      <div className="relative">
                        <Image
                          src={program.image || "/placeholder.svg"}
                          alt={program.title}
                          width={400}
                          height={300}
                          className="w-full h-48 object-cover transition-transform duration-500 ease-out scale-100"
                          ref={el => { imageRefs.current[index] = el }}
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-red-600 hover:bg-red-700 text-white px-3 py-1">{program.badge}</Badge>
                        </div>
                        <div className="absolute bottom-4 right-4 flex items-center text-white bg-black/50 rounded-full px-3 py-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="text-sm font-medium">{program.rating}</span>
                          <span className="text-xs text-gray-300 ml-1">({program.reviews})</span>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                        <p className="text-gray-600 mb-4 text-sm leading-relaxed">{program.description}</p>

                        {/* Program Details */}
                        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{program.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <Target className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{program.intensity}</span>
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{program.participants}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-xl font-bold text-red-600">{program.price}</span>
                          </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex gap-2">
                          <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 flex-1">
                            <Link href={`/book?program=${program.id}`}>Book Now</Link>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent"
                          >
                            <Link href={`/programs/${program.id}`}>
                              Details
                              <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            {currentPrograms.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full w-10 h-10 p-0 z-10"
                  onClick={prevSlide}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full w-10 h-10 p-0 z-10"
                  onClick={nextSlide}
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </>
            )}

            {/* Slide Indicators */}
            {currentPrograms.length > 1 && (
              <div className="flex justify-center mt-6 space-x-2">
                {currentPrograms.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentSlide ? "bg-red-600 w-6" : "bg-gray-300"
                    }`}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          // Desktop Grid Layout
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {currentPrograms.map((program, index) => (
              <Card
                key={program.id}
                className="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative">
                  <Image
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover transition-transform duration-500 ease-out scale-100"
                    ref={el => { imageRefs.current[index] = el }}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-600 hover:bg-red-700 text-white px-3 py-1">{program.badge}</Badge>
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center text-white bg-black/50 rounded-full px-3 py-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-sm font-medium">{program.rating}</span>
                    <span className="text-xs text-gray-300 ml-1">({program.reviews})</span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{program.description}</p>

                  {/* Program Details */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-red-600 mr-2" />
                      <span className="text-gray-700">{program.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Target className="h-4 w-4 text-red-600 mr-2" />
                      <span className="text-gray-700">{program.intensity}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-red-600 mr-2" />
                      <span className="text-gray-700">{program.participants}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xl font-bold text-red-600">{program.price}</span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-2">
                    <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 flex-1">
                      <Link href={`/book?program=${program.id}`}>Book Now</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent"
                    >
                      <Link href={`/programs/${program.id}`}>
                        Details
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
