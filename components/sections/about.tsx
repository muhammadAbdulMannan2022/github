"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParallaxSection } from "@/components/parallax-section";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, MeshWobbleMaterial } from "@react-three/drei";

gsap.registerPlugin(ScrollTrigger);

function FloatingOrb() {
  return (
    <mesh rotation={[0.6, 0.8, 0]}>
      <sphereGeometry args={[1.5, 64, 64]} />
      <MeshWobbleMaterial color="#00bcd4" factor={1.5} speed={2.5} />
    </mesh>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !textRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "center center",
        scrub: 1,
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 }
    ).fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 },
      "-=0.5"
    );
  }, []);

  return (
    <ParallaxSection offset={30}>
      <section
        id="about"
        ref={containerRef}
        className="relative min-h-screen flex items-center py-20 px-6 md:px-12"
      >
        {/* Background 3D */}
        <div className="absolute inset-0 -z-10">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[3, 3, 3]} />
            <FloatingOrb />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
          </Canvas>
        </div>

        <div className="max-w-4xl mx-auto w-full backdrop-blur-sm bg-black/30 p-10 rounded-3xl">
          <h2
            ref={titleRef}
            className="text-5xl md:text-6xl font-bold mb-8 gradient-text"
          >
            About Me
          </h2>
          <p
            ref={textRef}
            className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl"
          >
            Hey, I'm MD. ABDUL MANNAN — a frontend developer from Bangladesh who
            loves turning pixels into living, breathing interfaces. I craft
            modern web and mobile experiences using React, React Native, GSAP,
            and Three.js, mixing code with motion to make UI actually *feel*
            good.
            <br />
            <br />
            My style? Minimal, animated, and a lil bit chaotic — in the best
            way. I focus on clean architecture, smooth transitions, and user
            experiences that make people go “damn, that’s slick.”
            <br />
            <br />
            When I’m not shipping components or fighting with CSS, I’m usually
            experimenting with 3D, exploring AI tools, or finding new ways to
            make the web look less boring.
          </p>
        </div>
      </section>
    </ParallaxSection>
  );
}
