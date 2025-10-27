"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import ThreeDCanvas from "@/components/three-d-canvas";
import { SaturnScene } from "@/components/3d-models/saturn";

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current || !subtitleRef.current || !ctaRef.current) return;

    const tl = gsap.timeline({ delay: 1 });

    tl.fromTo(
      badgeRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out" }
    )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.3"
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "back.out" },
        "-=0.4"
      );

    // Floating animation for content container
    gsap.to(containerRef.current, {
      y: 15,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 w-full h-full">
        <ThreeDCanvas className="w-full h-full">
          <SaturnScene />
        </ThreeDCanvas>
      </div>

      <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/50 to-black/60" />

      <div
        ref={containerRef}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-12 max-w-4xl mx-auto"
      >
        {/* Badge */}
        <div
          ref={badgeRef}
          className="mb-6 px-4 py-2 rounded-full border border-accent/50 bg-accent/10 backdrop-blur-sm text-accent text-sm font-semibold glow-box"
        >
          ✨ Alien Developer from the Future
        </div>

        {/* Main title */}
        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-black mb-6 leading-tight tracking-tighter"
        >
          <span className="gradient-text block">MD. ABDUL MANNAN</span>
          <span className="text-2xl md:text-4xl text-accent mt-4 font-light tracking-widest">
            BEYOND HUMAN CODE
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl leading-relaxed font-light"
        >
          I craft{" "}
          <span className="text-accent font-semibold">
            dimensional experiences
          </span>{" "}
          with React, Three.js, and GSAP. Building the future, one pixel at a
          time.
        </p>

        {/* CTA Button */}
        <button
          ref={ctaRef}
          onClick={() => {
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group relative px-8 py-4 bg-accent text-background font-bold rounded-lg hover:bg-accent-dark transition-all duration-300 glow-box hover:shadow-2xl hover:shadow-accent/50 text-lg"
        >
          <span className="relative z-10">Explore My Dimensions</span>
          <div className="absolute inset-0 bg-accent/20 rounded-lg blur-xl group-hover:blur-2xl transition-all" />
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-accent text-xs font-semibold tracking-widest">
            SCROLL
          </span>
          <ChevronDown className="text-accent animate-pulse" size={32} />
        </div>
      </div>

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
