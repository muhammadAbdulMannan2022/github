"use client";

import { useEffect, useState } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import Navigation from "@/components/navigation";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Stats from "@/components/sections/stats";
import Skills from "@/components/sections/skills";
import Experience from "@/components/sections/experience";
import Projects3D from "@/components/sections/projects-3d";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import CustomCursor from "@/components/custom-cursor";
import Preloader from "@/components/preloader";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate preloader
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      {isLoading && <Preloader />}
      <CustomCursor />
      <Navigation />
      <main className="relative">
        <Hero />
        <About />
        <Stats />
        <Skills />
        <Experience />
        <Projects3D />
        <Testimonials />
        <Contact />
      </main>
    </ThemeProvider>
  );
}
