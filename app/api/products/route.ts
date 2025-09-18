import { NextResponse } from "next/server"

const products = [
  {
    id: 1,
    name: "Premium Protein Powder",
    category: "supplements",
    price: 280,
    originalPrice: 320,
    currency: "ZMW",
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.8,
    reviews: 124,
    badge: "Best Seller",
    description: "High-quality whey protein powder for muscle building and recovery",
    inStock: true,
    stock: 45,
  },
  {
    id: 2,
    name: "Resistance Bands Set",
    category: "gear",
    price: 150,
    currency: "ZMW",
    image: "/placeholder.svg?height=300&width=300",
    rating: 4.6,
    reviews: 89,
    badge: "New",
    description: "Complete set of resistance bands for full-body workouts",
    inStock: true,
    stock: 23,
  },
  // Add more products...
]

export async function GET() {
  return NextResponse.json(products)
}

export async function POST(request: Request) {
  const body = await request.json()

  // In a real app, you would save to a database
  const newProduct = {
    id: products.length + 1,
    ...body,
    createdAt: new Date().toISOString(),
  }

  products.push(newProduct)

  return NextResponse.json(newProduct, { status: 201 })
}
