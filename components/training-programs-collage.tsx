"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Target, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { useIsMobile } from "@/hooks/use-mobile"

const trainingPrograms = [
  {
    id: 1,
    title: "30-Day Transformation",
    description: "Complete body transformation program with personalized nutrition and workout plans. See real results in just one month with my proven system.",
    duration: "30 Days",
    intensity: "High",
    participants: "1-on-1",
    price: "ZMW 1,200",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Personal trainer", "Custom meal plan", "Progress tracking", "24/7 support"],
    badge: "Most Popular",
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 2,
    title: "Strength & Power",
    description: "Build serious muscle and strength with my powerlifting-focused program. Perfect for athletes and serious lifters looking to maximize their potential.",
    duration: "12 Weeks",
    intensity: "Very High",
    participants: "Small Group",
    price: "ZMW 800",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Olympic lifts", "Progressive overload", "Strength testing", "Competition prep"],
    badge: "Advanced",
    rating: 4.8,
    reviews: 89,
  },
  {
    id: 3,
    title: "Weight Loss Journey",
    description: "Sustainable weight loss program combining cardio, strength training, and nutrition coaching for lasting results that transform your lifestyle.",
    duration: "12 Weeks",
    intensity: "Medium",
    participants: "Small Group",
    price: "ZMW 900",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Cardio & strength", "Nutrition coaching", "Habit formation", "Community support"],
    badge: "Results Guaranteed",
    rating: 4.9,
    reviews: 189,
  },
  {
    id: 4,
    title: "Athletic Performance",
    description: "Sport-specific training for athletes looking to improve performance, speed, and agility in their chosen sport with professional guidance.",
    duration: "16 Weeks",
    intensity: "High",
    participants: "1-on-1",
    price: "ZMW 1,500",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Sport-specific drills", "Speed training", "Injury prevention", "Performance testing"],
    badge: "Professional",
    rating: 4.8,
    reviews: 67,
  },
  {
    id: 5,
    title: "Functional Fitness",
    description: "Improve everyday movement patterns and build practical strength that translates to real-life activities and better quality of life.",
    duration: "8 Weeks",
    intensity: "Medium",
    participants: "Group Class",
    price: "ZMW 600",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Movement patterns", "Core stability", "Balance training", "Injury prevention"],
    badge: "Beginner Friendly",
    rating: 4.7,
    reviews: 143,
  },
  {
    id: 6,
    title: "HIIT Bootcamp",
    description: "High-intensity interval training that burns fat fast. Perfect for busy professionals who want maximum results in minimum time.",
    duration: "6 Weeks",
    intensity: "Very High",
    participants: "Group Class",
    price: "ZMW 600",
    image: "/placeholder.svg?height=400&width=600",
    features: ["Fat burning", "Cardio conditioning", "Functional movements", "Team motivation"],
    badge: "Fat Burner",
    rating: 4.7,
    reviews: 124,
  },
]

export default function TrainingProgramsCollage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const isMobile = useIsMobile()
  const imageRefs = useRef<(HTMLImageElement | null)[]>([])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % trainingPrograms.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + trainingPrograms.length) % trainingPrograms.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    imageRefs.current = imageRefs.current.slice(0, trainingPrograms.length)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scale-105")
            entry.target.classList.remove("scale-100")
          } else {
            entry.target.classList.remove("scale-105")
            entry.target.classList.add("scale-100")
          }
        })
      },
      { threshold: 0.5 }
    )

    imageRefs.current.forEach((img) => {
      if (img) observer.observe(img)
    })

    return () => {
      imageRefs.current.forEach((img) => {
        if (img) observer.unobserve(img)
      })
    }
  }, [trainingPrograms.length])

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Training Programs</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Choose from my comprehensive range of training programs designed to meet your specific fitness goals
          </p>
        </div>

        {isMobile ? (
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {trainingPrograms.map((program, index) => (
                  <div key={program.id} className="w-full flex-shrink-0">
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden mx-2">
                      <div className="relative">
                        <Image
                          src={program.image || "/placeholder.svg"}
                          alt={program.title}
                          width={600}
                          height={300}
                          className="w-full h-48 object-cover transition-transform duration-500 ease-out scale-100"
                          ref={(el) => {
                            imageRefs.current[index] = el
                          }}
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

                      <div className="p-6">
                        <h3 className="text-2xl font-bold mb-3">{program.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">{program.description}</p>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="flex items-center text-sm">
                            <Clock className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{program.duration}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Target className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{program.intensity}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Users className="h-4 w-4 text-red-600 mr-2" />
                            <span className="text-gray-700">{program.participants}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-xl font-bold text-red-600">{program.price}</span>
                          </div>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-semibold text-gray-900 mb-2">What's Included:</h4>
                          <div className="grid grid-cols-2 gap-1">
                            {program.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center text-xs text-gray-600">
                                <div className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2 flex-shrink-0" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button asChild size="sm" className="bg-red-600 hover:bg-red-700 flex-1">
                            <Link href={`/book?program=${program.id}`}>Book Now</Link>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent flex-1"
                          >
                            <Link href={`/programs/${program.id}`}>Learn More</Link>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {trainingPrograms.length > 1 && (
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

            {trainingPrograms.length > 1 && (
              <div className="flex justify-center mt-6 space-x-2">
                {trainingPrograms.map((_, index) => (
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
          <div className="space-y-12 md:space-y-20">
            {trainingPrograms.map((program, index) => (
              <div
                key={program.id}
                className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-6 md:gap-12 items-center`}
              >
                <div className="w-full md:w-1/2 relative group">
                  <div className="relative overflow-hidden rounded-2xl shadow-xl">
                    <Image
                      src={program.image || "/placeholder.svg"}
                      alt={program.title}
                      width={600}
                      height={400}
                      className="w-full h-64 md:h-80 object-cover transition-transform duration-500 ease-out scale-100"
                      ref={(el) => {
                        imageRefs.current[index] = el
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-red-600 hover:bg-red-700 text-white px-3 py-1">{program.badge}</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 flex items-center text-white">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium">{program.rating}</span>
                      <span className="text-sm text-gray-300 ml-1">({program.reviews})</span>
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-1/2 space-y-4 md:space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">{program.title}</h3>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">{program.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4">
                    <div className="flex items-center text-sm md:text-base">
                      <Clock className="h-4 w-4 md:h-5 md:w-5 text-red-600 mr-2" />
                      <span className="text-gray-700">{program.duration}</span>
                    </div>
                    <div className="flex items-center text-sm md:text-base">
                      <Target className="h-4 w-4 md:h-5 md:w-5 text-red-600 mr-2" />
                      <span className="text-gray-700">{program.intensity}</span>
                    </div>
                    <div className="flex items-center text-sm md:text-base">
                      <Users className="h-4 w-4 md:h-5 md:w-5 text-red-600 mr-2" />
                      <span className="text-gray-700">{program.participants}</span>
                    </div>
                    <div className="flex items-center text-sm md:text-base">
                      <span className="text-2xl md:text-3xl font-bold text-red-600">{program.price}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">What's Included:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {program.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-red-600 rounded-full mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 flex-1 sm:flex-none">
                      <Link href={`/book?program=${program.id}`}>Book Now</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white flex-1 sm:flex-none bg-transparent"
                    >
                      <Link href={`/programs/${program.id}`}>Learn More</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
