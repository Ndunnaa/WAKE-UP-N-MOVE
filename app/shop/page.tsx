"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ShoppingCart, Filter, Star } from "lucide-react"
import Image from "next/image"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { convertPrice, useCurrency } from "@/components/currency-converter"

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")
  const { currency } = useCurrency()

  const searchParams = useSearchParams()

  useEffect(() => {
    const categoryParam = searchParams.get("category")
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
  }, [searchParams])

  const products = [
    {
      id: 1,
      name: "Premium Protein Powder",
      category: "supplements",
      price: 280,
      originalPrice: 320,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 124,
      badge: "Best Seller",
    },
    {
      id: 2,
      name: "WUNM Training Hoodie",
      category: "wunmerch",
      price: 150,
      originalPrice: null,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviews: 89,
      badge: "New",
    },
    {
      id: 3,
      name: "Green Detox Juice",
      category: "juices",
      price: 45,
      originalPrice: null,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 156,
      badge: "Popular",
    },
    {
      id: 4,
      name: "7-Day Meal Plan",
      category: "meals",
      price: 200,
      originalPrice: null,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviews: 203,
      badge: "Recommended",
    },
    {
      id: 5,
      name: "WUNM Performance Tee",
      category: "wunmerch",
      price: 180,
      originalPrice: 220,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviews: 67,
      badge: "Sale",
    },
    {
      id: 6,
      name: "Energy Boost Smoothie",
      category: "juices",
      price: 50,
      originalPrice: null,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviews: 92,
      badge: "",
    },
    {
      id: 7,
      name: "WUNM Gym Bag",
      category: "wunmerch",
      price: 450,
      originalPrice: null,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviews: 78,
      badge: "Premium",
    },
    {
      id: 8,
      name: "30-Day Transformation Plan",
      category: "meals",
      price: 350,
      originalPrice: null,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviews: 145,
      badge: "Best Value",
    },
  ]

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((product) => product.category === selectedCategory)

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.id - a.id
      case "featured":
      default:
        return 0
    }
  })

  // Get background image based on selected category
  const getBackgroundImage = () => {
    switch (selectedCategory) {
      case "wunmerch":
        return "/placeholder.svg?height=1080&width=1920"
      case "juices":
        return "/placeholder.svg?height=1080&width=1920"
      case "meals":
        return "/placeholder.svg?height=1080&width=1920"
      case "supplements":
        return "/placeholder.svg?height=1080&width=1920"
      default:
        return "/placeholder.svg?height=1080&width=1920"
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-16">
        {/* Hero Section with Image Background */}
        <section className="relative py-20 text-white overflow-hidden">
          <Image
            src={getBackgroundImage() || "/placeholder.svg"}
            alt="Shop Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Shop WUNM</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Premium fitness gear, nutritious juices, and personalized meal plans to fuel your transformation
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 border-b">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <Filter className="h-5 w-5 text-gray-500" />
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="wunmerch">WUNMerch</SelectItem>
                    <SelectItem value="juices">Juices</SelectItem>
                    <SelectItem value="meals">Meal Plans</SelectItem>
                    <SelectItem value="supplements">Supplements</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">{sortedProducts.length} products</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid with Background */}
        <section
          className="py-12 relative"
          style={{
            backgroundImage: `url(${getBackgroundImage()})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Background overlay */}
          <div className="absolute inset-0 bg-white/90 backdrop-blur-sm"></div>

          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sortedProducts.map((product) => (
                <Card
                  key={product.id}
                  className="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/95 backdrop-blur-sm"
                >
                  <div className="relative overflow-hidden">
                    {product.badge && (
                      <Badge className="absolute top-3 left-3 z-10 bg-red-600 hover:bg-red-700">{product.badge}</Badge>
                    )}
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={300}
                      height={300}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-gray-500">({product.reviews})</span>
                    </div>

                    <h3 className="font-bold text-lg mb-2 group-hover:text-red-600 transition-colors">
                      {product.name}
                    </h3>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold">{convertPrice(product.price, currency)}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            {convertPrice(product.originalPrice, currency)}
                          </span>
                        )}
                      </div>
                    </div>

                    <Button className="w-full mt-4 bg-black hover:bg-red-600 transition-colors">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl font-bold mb-4">Get Exclusive Offers</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Subscribe to our newsletter for early access to new products and special discounts
            </p>
            <div className="flex max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Button className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-l-none">Subscribe</Button>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  )
}
