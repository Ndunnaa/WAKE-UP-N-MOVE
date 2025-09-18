"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Search, User, ShoppingCart, Menu, ChevronDown } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

const DEFAULT_CURRENCY = "ZMW"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [currency, setCurrency] = useState<string>(DEFAULT_CURRENCY)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("currency")
    if (stored) setCurrency(stored)
  }, [])

  // Sync across tabs
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "currency" && e.newValue) setCurrency(e.newValue)
    }
    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [])

  // Save to localStorage when changed
  const handleCurrencyChange = (val: string) => {
    setCurrency(val)
    localStorage.setItem("currency", val)
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const iconColor = isScrolled ? "text-gray-900" : "text-white"

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement Bar */}
      <div
        className="w-full bg-black text-white text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.22em] uppercase text-center py-2"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        *FREE LUSAKA DELIVERY WITH EVERY PURCHASE OF K500 OR MORE
      </div>

      {/* Nav Bar */}
      <div
        className={[
          "transition-colors duration-300",
          isScrolled ? "bg-white/95 text-gray-900 shadow-sm backdrop-blur" : "bg-transparent text-black",
        ].join(" ")}
      >
        <div className="container mx-auto h-14 sm:h-16 px-3 sm:px-3 flex items-center justify-between relative">
          {/* Left */}
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu" className="hover:bg-white/10">
                  <Menu className={`h-5 w-5 ${iconColor}`} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] sm:w-[320px]">
                <nav className="mt-10 grid gap-4 text-lg font-medium">
                  <Link href="/">Home</Link>
                  <Link href="/about">About</Link>
                  <Link href="/programs">Programs</Link>
                  <Link href="/book">Book</Link>
                  <Link href="/shop">Shop</Link>
                  <Link href="/testimonials">Testimonials</Link>
                  <Link href="/collaborate">Collaborate</Link>
                  <Link href="/contact">Contact</Link>
                </nav>
                <div className="mt-6 pt-6 border-t">
                  <div className="text-sm text-muted-foreground mb-2">Currency</div>
                  <Select value={currency} onValueChange={handleCurrencyChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="ZMW">ZMW</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Center: LOGO */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link
              href="/"
              className={`border-2 py-3 text-sm font-black tracking-[0.3em] transition-colors px-3 ${
                isScrolled ? "border-black text-black" : "border-white text-white"
              }`}
            >
              WUNM
            </Link>
          </div>

          {/* Right */}
          <div className="flex items-center gap-1">
            <Select value={currency} onValueChange={handleCurrencyChange}>
              <SelectTrigger
                className={`border-none bg-transparent text-xs px-1 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                <SelectValue />
                <ChevronDown className="h-3 w-3 ml-1" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD $</SelectItem>
                <SelectItem value="ZMW">ZMW</SelectItem>
                <SelectItem value="GBP">GBP £</SelectItem>
                <SelectItem value="EUR">EUR €</SelectItem>
              </SelectContent>
            </Select>

            <button
              aria-label="Search"
              className={`border-none bg-transparent text-xs w-4 ${
                isScrolled ? "text-black hover:bg-gray-100" : "text-white hover:bg-white/10"
              }`}
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              href="/auth"
              aria-label="Account"
              className={`rounded-md p-2 transition-colors px-2 ${
                isScrolled ? "text-black hover:bg-gray-100" : "text-white hover:bg-white/10"
              }`}
            >
              <User className="h-5 w-5" />
            </Link>

            <Link
              href="/cart"
              aria-label="Cart"
              className={`rounded-md p-2 transition-colors ${
                isScrolled ? "text-black hover:bg-gray-100" : "text-white hover:bg-white/10"
              }`}
            >
              <ShoppingCart className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
