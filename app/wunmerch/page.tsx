"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star, Users, Award, Zap } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function wunmerchPage() {
  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Performance First",
      description:
        "Every piece is engineered for peak athletic performance with moisture-wicking and breathable fabrics.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Premium Quality",
      description: "We use only the finest materials and construction techniques to ensure durability and comfort.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Driven",
      description:
        "Designed by athletes, for athletes. Every product is tested by our community of fitness enthusiasts.",
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Sustainable",
      description: "Committed to environmental responsibility with eco-friendly materials and ethical manufacturing.",
    },
  ]

  const productCategories = [
    {
      name: "Training Apparel",
      description: "High-performance workout clothes",
      image: "/placeholder.svg?height=300&width=400",
      items: ["Performance Tees", "Training Shorts", "Compression Wear", "Hoodies"],
    },
    {
      name: "Accessories",
      description: "Essential fitness accessories",
      image: "/placeholder.svg?height=300&width=400",
      items: ["Water Bottles", "Gym Bags", "Resistance Bands", "Workout Gloves"],
    },
    {
      name: "Lifestyle",
      description: "Everyday comfort meets style",
      image: "/placeholder.svg?height=300&width=400",
      items: ["Casual Tees", "Joggers", "Caps", "Sneakers"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        {/* Hero Section with Image Background */}
        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="WUNMerch Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="bg-black hover:bg-black text-white px-4 py-2 mb-6">Coming Soon</Badge>
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                  WUNM<span className="text-red-400">Brand</span>
                </h1>
                <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
                  Premium fitness apparel and accessories designed for the modern athlete. Where fitness meets
                  fashion, and quality meets performance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-black hover:bg-black px-8 py-3">
                    <Link href="/notify">Get Early Access</Link>
                  </Button>
                  
                </div>
              </div>

              <div className="relative">
                <Image
                  src="/placeholder.svg?height=600&width=500"
                  alt="WUNMerch Products"
                  width={500}
                  height={600}
                  className="rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section id="story" className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">The Story Behind WUNMerch</h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="text-xl leading-relaxed mb-6">
                Born from the passion of fashion enthusiasts and the vision of Kwesi Blay, WUNMerch represents more than
                just apparel – it's a movement. Every piece tells a story of dedication, perseverance, and the
                relentless pursuit of excellence.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                We believe that what you wear should inspire you to push harder, reach further, and never settle. That's
                why every WUNMBrand product is crafted with the highest quality materials and designed with the athlete's
                needs in mind.
              </p>
              <p className="text-lg leading-relaxed">
                Join the MOVEment. Wear your ambition. Be part of something bigger.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4 bg-gray-50">
          
        </section>

        {/* Product Categories */}
        

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-black to-black text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Be the First to Experience The Fashion-Brand</h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Join our exclusive waitlist and get early access to our launch collection, plus special discounts and
              behind-the-scenes content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-black hover:bg-gray-100 px-8 py-3">
                <Link href="/notify">Join Waitlist</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent px-8 py-3"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}
