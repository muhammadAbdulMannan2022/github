"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!textRef.current || !containerRef.current) return

    const tl = gsap.timeline()

    // Animate text reveal
    tl.fromTo(textRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
      .to(textRef.current, { opacity: 0, y: -20, duration: 0.8, ease: "power2.in" }, "+=1.5")
      .to(containerRef.current, { opacity: 0, pointerEvents: "none", duration: 0.5 }, "-=0.3")
  }, [])

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div ref={textRef} className="text-center">
        <h1 className="text-4xl md:text-6xl font-bold gradient-text">Abdullah</h1>
        <p className="text-text-secondary mt-2">Frontend Developer</p>
      </div>
    </div>
  )
}
