"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface ScrollParallaxProps {
  children: React.ReactNode
  offset?: number
  className?: string
}

export default function ScrollParallax({ children, offset = 50, className = "" }: ScrollParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    gsap.to(containerRef.current, {
      y: offset,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
        markers: false,
      },
    })
  }, [offset])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
