"use client"

import { useEffect, useRef, useState } from "react"
import { Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showControls, setShowControls] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const playPromiseRef = useRef<Promise<void> | null>(null)

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current

    if (!video || !section) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            // Auto-play when 50% of video is visible
            handlePlay()
          } else {
            // Pause when less than 50% visible
            handlePause()
          }
        })
      },
      { threshold: 0.5 },
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
      // Clean up any pending play promise
      if (playPromiseRef.current) {
        playPromiseRef.current.catch(() => {
          // Ignore any errors during cleanup
        })
      }
    }
  }, [])

  const handlePlay = async () => {
    const video = videoRef.current
    if (!video || isLoading) return

    try {
      setIsLoading(true)

      // Wait for any pending play promise to resolve
      if (playPromiseRef.current) {
        await playPromiseRef.current
      }

      // Only play if video is paused
      if (video.paused) {
        playPromiseRef.current = video.play()
        await playPromiseRef.current
        setIsPlaying(true)
      }
    } catch (error) {
      // Handle play interruption gracefully
      if (typeof error === "object" && error !== null && "name" in error && (error as { name: string }).name !== "AbortError") {
        console.warn("Video play failed:", error)
      }
      setIsPlaying(false)
    } finally {
      setIsLoading(false)
      playPromiseRef.current = null
    }
  }

  const handlePause = async () => {
    const video = videoRef.current
    if (!video || isLoading) return

    try {
      setIsLoading(true)

      // Wait for any pending play promise to resolve before pausing
      if (playPromiseRef.current) {
        await playPromiseRef.current
      }

      // Only pause if video is playing
      if (!video.paused) {
        video.pause()
        setIsPlaying(false)
      }
    } catch (error) {
      // Handle any errors during pause
      console.warn("Video pause failed:", error)
    } finally {
      setIsLoading(false)
      playPromiseRef.current = null
    }
  }

  const togglePlay = async () => {
    if (isLoading) return

    if (isPlaying) {
      await handlePause()
    } else {
      await handlePlay()
    }
  }

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        poster="/placeholder.svg?height=1080&width=1920&text=Kwesi+Blay+Training+Video"
        onLoadStart={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={(e) => {
          console.warn("Video error:", e)
          setIsLoading(false)
          setIsPlaying(false)
        }}
      >
        {/* In a real implementation, you would have actual video sources */}
        <source src="/placeholder-video.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        Your browser does not support the video tag.
      </video>

      {/* Fallback Image for when video fails to load */}
      <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
        <img
          src="/placeholder.svg?height=1080&width=1920&text=Kwesi+Blay+Training+Video"
          alt="Kwesi Blay Training"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Meet Kwesi Blay</h2>
          <p className="text-xl md:text-2xl mb-8 font-light max-w-2xl mx-auto">
            Your certified fitness trainer and wellness coach, dedicated to helping you achieve your best self
          </p>

          {/* Play/Pause Button */}
          {showControls && (
            <Button
              onClick={togglePlay}
              disabled={isLoading}
              size="lg"
              className={`rounded-full w-20 h-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm border-2 border-white/50 transition-all duration-200 ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? (
                <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-8 w-8 text-white ml-0" />
              ) : (
                <Play className="h-8 w-8 text-white ml-1" />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Bottom gradient for better text readability */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
    </section>
  )
}
