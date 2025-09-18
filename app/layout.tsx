import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import SpotifyMiniPlayer from "@/components/spotify widget"

export const metadata: Metadata = {
  title: "WUNM Fitness",
  description: "Inspiring people to MOVE more",
    generator: 'v0.app'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        <SpotifyMiniPlayer />
      </body>
    </html>
  )
}
