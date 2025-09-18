"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX, Play, Pause } from "lucide-react"

export default function FullWidthVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.intersectionRatio >= 0.4)
      },
      { threshold: 0.4 },
    )

    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isVisible && !isPlaying) {
      video
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch(console.error)
    } else if (!isVisible && isPlaying) {
      video.pause()
      setIsPlaying(false)
    }
  }, [isVisible, isPlaying])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleEnded = () => {
      if (!hasPlayedOnce) {
        setHasPlayedOnce(true)
        setIsMuted(true)
        video.muted = true
      }
      // Video will continue looping due to loop attribute
    }

    video.addEventListener("ended", handleEnded)
    return () => video.removeEventListener("ended", handleEnded)
  }, [hasPlayedOnce])

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return

    const newMutedState = !isMuted
    setIsMuted(newMutedState)
    video.muted = newMutedState
  }

  const togglePlayPause = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
      setIsPlaying(false)
    } else {
      video
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch(console.error)
    }
  }

  return (
    <section className="relative w-full">
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
        >
          <source src="/placeholder-video.mp4" type="video/mp4" />
          <source
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Video Controls Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent">
          <div className="absolute bottom-4 left-4 flex items-center gap-3">
            <button
              onClick={togglePlayPause}
              className="rounded-full bg-white/20 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>

            <button
              onClick={toggleMute}
              className="rounded-full bg-white/20 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>

          {/* Video Title/Description */}
          <div className="absolute bottom-4 right-4 max-w-md text-right text-white">
            <h3 className="mb-2 text-xl font-bold">WUNM Training Experience</h3>
            <p className="text-sm text-white/80">
              Discover our comprehensive programs designed to transform your body and mind.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
