"use client"

import { useTheme } from "@/components/theme-provider"
import { Moon, Sun } from "lucide-react"

export default function Navigation() {
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="text-xl md:text-2xl font-bold gradient-text">Abdullah</div>

      <div className="flex items-center gap-6">
        <a href="#about" className="text-sm md:text-base text-foreground/70 hover:text-accent transition-colors">
          About
        </a>
        <a href="#experience" className="text-sm md:text-base text-foreground/70 hover:text-accent transition-colors">
          Experience
        </a>
        <a href="#projects-3d" className="text-sm md:text-base text-foreground/70 hover:text-accent transition-colors">
          Work
        </a>
        <a href="#testimonials" className="text-sm md:text-base text-foreground/70 hover:text-accent transition-colors">
          Testimonials
        </a>
        <a href="#contact" className="text-sm md:text-base text-foreground/70 hover:text-accent transition-colors">
          Contact
        </a>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-card transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={20} className="text-accent" /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  )
}
