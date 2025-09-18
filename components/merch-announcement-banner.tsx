"use client"

import { useState, useEffect } from "react"
import { ArrowRight } from 'lucide-react'
import Link from "next/link"

export default function MerchAnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true)

  // You can add logic here to hide the banner after a certain time or on user interaction
  // For now, it will always be visible.

  if (!isVisible) return null

  return (
    <div className="relative w-full bg-red-600 text-white py-3 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap">
        <span className="text-lg font-semibold mr-8">🔥 NEW MERCH DROPPING SOON! 🔥</span>
        <span className="text-lg font-semibold mr-8">Stay tuned for exclusive WUNM apparel and gear!</span>
        <Link href="/notify" className="inline-flex items-center text-lg font-semibold underline hover:no-underline mr-8">
          Get Notified <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
        <span className="text-lg font-semibold mr-8">🔥 NEW MERCH DROPPING SOON! 🔥</span>
        <span className="text-lg font-semibold mr-8">Stay tuned for exclusive WUNM apparel and gear!</span>
        <Link href="/notify" className="inline-flex items-center text-lg font-semibold underline hover:no-underline mr-8">
          Get Notified <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%; /* Double the width to allow seamless looping */
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  )
}
