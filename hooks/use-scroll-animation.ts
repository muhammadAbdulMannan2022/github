"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  trigger?: string | HTMLElement
  start?: string
  end?: string
  scrub?: boolean | number
  markers?: boolean
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!elementRef.current) return

    const trigger = options.trigger || elementRef.current
    const start = options.start || "top center"
    const end = options.end || "center center"
    const scrub = options.scrub !== undefined ? options.scrub : 1

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub,
        markers: options.markers || false,
      },
    })

    return () => {
      tl.kill()
    }
  }, [options])

  return elementRef
}
