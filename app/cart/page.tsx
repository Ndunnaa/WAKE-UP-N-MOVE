"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { convertPrice, useCurrency } from "@/components/currency-converter"
import { toast } from "@/hooks/use-toast"

interface CartItem {
  id: number
  productId: string
  name: string
  price: number
  quantity: number
  type: "service" | "program" | "product"
  image?: string
  details?: {
    duration?: string
    trainer?: string
    date?: string
    time?: string
    features?: string[]
  }
}

export default function CartPage() {
  const { currency } = useCurrency()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchCartItems()
  }, [])

  const fetchCartItems = async () => {
    try {
      const response = await fetch("/api/cart")
      const data = await response.json()
      setCartItems(data || [])
    } catch (error) {
      console.error("Failed to fetch cart items:", error)
      toast({
        title: "Error",
        description: "Failed to load cart items",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const updateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(productId)
      return
    }

    try {
      const response = await fetch("/api/cart", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId, quantity: newQuantity }),
      })

      if (response.ok) {
        setCartItems((items) =>
          items.map((item) => (item.productId === productId ? { ...item, quantity: newQuantity } : item)),
        )
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update quantity",
        variant: "destructive",
      })
    }
  }

  const removeItem = async (productId: string) => {
    try {
      const response = await fetch("/api/cart", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      })

      if (response.ok) {
        setCartItems((items) => items.filter((item) => item.productId !== productId))
        toast({
          title: "Item Removed",
          description: "Item has been removed",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove item",
        variant: "destructive",
      })
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 500 ? 0 : 50 // Free shipping over ZMW 500
  const total = subtotal + shipping

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-28 pb-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
            <p>Loading your cart...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-28 pb-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">Add some products or book a training session to get started</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-black hover:bg-black">
                <Link href="/shop">Browse Products</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/book">Book Training</Link>
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Cart Items ({cartItems.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.productId} className="flex items-start space-x-4 p-4 border rounded-lg">
                      <Image
                        src={
                          item.image ||
                          `/placeholder.svg?height=100&width=100&text=${encodeURIComponent(item.name) || "/placeholder.svg"}`
                        }
                        alt={item.name}
                        width={80}
                        height={80}
                        className="rounded-md object-cover flex-shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <p className="text-red-600 font-bold text-lg">{convertPrice(item.price, currency)}</p>

                        {/* Service/Program Details */}
                        {item.details && (
                          <div className="mt-2 space-y-1">
                            {item.details.duration && (
                              <p className="text-sm text-gray-600">Duration: {item.details.duration}</p>
                            )}
                            {item.details.trainer && (
                              <p className="text-sm text-gray-600">Trainer: {item.details.trainer}</p>
                            )}
                            {item.details.date && item.details.time && (
                              <p className="text-sm text-gray-600">
                                Scheduled: {item.details.date} at {item.details.time}
                              </p>
                            )}
                            {item.details.features && (
                              <div className="mt-2">
                                <p className="text-sm font-medium text-gray-700">Includes:</p>
                                <ul className="text-sm text-gray-600 list-disc list-inside">
                                  {item.details.features.slice(0, 3).map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                  ))}
                                  {item.details.features.length > 3 && (
                                    <li>+{item.details.features.length - 3} more features</li>
                                  )}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Type Badge */}
                        <div className="mt-2">
                          <span
                            className={`inline-block px-2 py-1 text-xs rounded-full ${
                              item.type === "service"
                                ? "bg-blue-100 text-blue-800"
                                : item.type === "program"
                                  ? "bg-green-100 text-black"
                                  : "bg-gray-100 text-black"
                            }`}
                          >
                            {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end space-y-2">
                        {/* Quantity Controls - Only for products, not services/programs */}
                        {item.type === "product" ? (
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.productId, Number.parseInt(e.target.value) || 0)}
                              className="w-16 text-center"
                              min="0"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                        )}

                        <div className="text-right">
                          <p className="font-bold text-lg">{convertPrice(item.price * item.quantity, currency)}</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.productId)}
                            className="text-black hover:text-black hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="shadow-lg sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-medium">{convertPrice(subtotal, currency)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span> Delivery:</span>
                    <span className="font-medium">{shipping === 0 ? "Free" : convertPrice(shipping, currency)}</span>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span>{convertPrice(total, currency)}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-black hover:bg-red-700 py-3 text-lg">Proceed to Checkout</Button>

                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/shop">Continue Shopping</Link>
                  </Button>

                  <div className="text-sm text-gray-600 space-y-2">
                    <p>• Free delivery on orders over ZMW 500</p>
                    <p>• Secure payment processing</p>
                    <p>• Email confirmation for all bookings</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
