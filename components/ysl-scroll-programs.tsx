"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"

const programs = [
  {
    id: 1,
   
    image: "/placeholder.svg?height=600&width=400&text=Strength",
   
  },
  {
    id: 2,
    image: "/placeholder.svg?height=600&width=400&text=Cardio",
  },
  {
    id: 3,
    image: "/placeholder.svg?height=600&width=400&text=Flexibility",
  },
  {
    id: 4,
    image: "/placeholder.svg?height=600&width=400&text=Functional",
  },
]

export default function YSLScrollPrograms() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const scroller = scrollerRef.current
    if (!container || !scroller) return

    const handleScroll = () => {
      const rect = container.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)))
      const maxScroll = scroller.scrollWidth - scroller.clientWidth
      scroller.scrollLeft = progress * maxScroll
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <div className="absolute left-8 top-1/2 z-10 -translate-y-1/2 text-white sm:left-12">
            <h2 className="mb-4 text-4xl font-bold tracking-wider sm:text-6xl">
              WUNM
              <br />
              PROGRAMS
            </h2>
            <p className="max-w-md text-lg text-white/80">
              Join The MOVEment
            </p>
          </div>

          <div ref={scrollerRef} className="flex h-full items-center gap-8 overflow-x-hidden pl-[50vw]">
            {programs.map((program) => (
              <div key={program.id} className="group relative h-[70vh] w-80 flex-shrink-0 overflow-hidden rounded-2xl">
                <Image
                  src={program.image || "/placeholder.svg"}

                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110" alt={""}                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-8 left-6 right-6 text-white">
                  <div className="mb-3 flex items-center gap-4 text-xs font-medium">
                  </div>
                
                  <Link
                    href={`/programs/${program.id}`}
                    className="inline-block rounded-full bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-200"
                  >
                   
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
