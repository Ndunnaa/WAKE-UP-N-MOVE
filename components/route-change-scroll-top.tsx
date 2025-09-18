"use client"

import { useEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"

/**
 * Forces the window to scroll to the top on route changes.
 * Works for App Router client-side navigations and when query changes.
 */
export default function RouteChangeScrollTop() {
  const pathname = usePathname()
  const search = useSearchParams()

  useEffect(() => {
    // Use 'auto' for instant jump (no animation) to top-left
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [pathname, search?.toString()])

  return null
}
