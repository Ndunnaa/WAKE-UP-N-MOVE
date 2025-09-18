"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"

export default function ScrollBanner() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      // Hide banner immediately when scrolled down
      setIsVisible(window.scrollY === 0)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-40 bg-red-600 text-white py-1 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="text-center">
        <Badge className="bg-transparent border-white text-white hover:bg-white hover:text-red-600 px-4 py-1 text-xs font-medium">
          Train with the Best – Book Now
        </Badge>
      </div>
    </div>
  )
}
