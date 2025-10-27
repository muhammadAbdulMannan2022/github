"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ParallaxSection } from "@/components/parallax-section"

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Animation",
    skills: ["GSAP", "Three.js", "React Three Fiber", "Framer Motion"],
  },
  {
    category: "Mobile",
    skills: ["React Native", "Expo", "Native Development", "Cross-platform"],
  },
  {
    category: "Tools & Others",
    skills: ["Firebase", "Git", "Webpack", "Performance Optimization"],
  },
]

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !skillsRef.current) return

    const skillElements = skillsRef.current.querySelectorAll(".skill-item")
    const categoryElements = skillsRef.current.querySelectorAll(".skill-category")

    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
        },
      },
    )

    categoryElements.forEach((category, catIndex) => {
      gsap.fromTo(
        category,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: catIndex * 0.1,
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top center",
          },
        },
      )
    })

    skillElements.forEach((skill, index) => {
      gsap.fromTo(
        skill,
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          delay: Math.floor(index / 4) * 0.1 + (index % 4) * 0.05,
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top center",
          },
        },
      )
    })
  }, [])

  return (
    <ParallaxSection offset={-30}>
      <section id="skills" ref={containerRef} className="relative min-h-screen flex items-center py-20 px-6 md:px-12">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto w-full">
          <h2 ref={titleRef} className="text-5xl md:text-6xl font-bold mb-16 gradient-text">
            Skills & Tech Stack
          </h2>

          <div ref={skillsRef} className="grid md:grid-cols-2 gap-12">
            {skillCategories.map((category, catIndex) => (
              <div key={catIndex} className="skill-category">
                <h3 className="text-2xl font-bold mb-6 text-accent">{category.category}</h3>
                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="skill-item p-4 bg-card-bg border border-border rounded-lg hover:border-accent hover:glow-box transition-all duration-300 cursor-pointer group"
                    >
                      <p className="text-center font-semibold text-foreground group-hover:text-accent transition-colors text-sm md:text-base">
                        {skill}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ParallaxSection>
  )
}
