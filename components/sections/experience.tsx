"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas } from "@react-three/fiber";
import { MeshWobbleMaterial, OrbitControls } from "@react-three/drei";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    year: "Present",
    title: "Frontend Developer",
    company: "JVAI",
    description:
      "Building sleek and animated interfaces that make AI feel human (and look sexy 😎). Working with React, GSAP, and Three.js to craft magical UI experiences.",
  },
  {
    year: "2023",
    title: "Chief Bug Creator",
    company: "My Own Repo",
    description:
      "Accidentally shipped bugs to production, then fixed them so fast that the bugs filed HR complaints. Real dev hours only 💀.",
  },
  {
    year: "2022",
    title: "Full-Time Stack Overflow Scroller",
    company: "Remote (of course)",
    description:
      "Mastered the ancient art of Ctrl+C and Ctrl+V. Learned that 'it works on my machine' is a valid defense in any debate.",
  },
  {
    year: "2021",
    title: "Intern of Broken Builds",
    company: "npm install -g chaos",
    description:
      "Spent days fixing what I broke in minutes. Learned that deleting node_modules is spiritual healing.",
  },
  {
    year: "Timeless",
    title: "Chief 'Break & Learn' Officer",
    company: "The Internet",
    description:
      "No degree, no roadmap — just vibes, caffeine, and a never-ending debug journey. Experience? Nah, just try–break–learn–repeat 🔁.",
  },
];

function FloatingCube() {
  return (
    <mesh rotation={[0.5, 0.5, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <MeshWobbleMaterial color="#00bcd4" factor={1.5} speed={2} />
    </mesh>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const items = containerRef.current.querySelectorAll(".experience-item");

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
      }
    );

    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: item,
            start: "top center+=100",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-20 px-6 md:px-12"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 3, 3]} />
          <FloatingCube />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
        </Canvas>
      </div>

      <div className="max-w-4xl mx-auto w-full backdrop-blur-sm bg-black/30 p-10 rounded-3xl">
        <h2
          ref={titleRef}
          className="text-5xl md:text-6xl font-bold mb-16 gradient-text"
        >
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="flex gap-6">
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-accent rounded-full mt-2" />
                  {index < experiences.length - 1 && (
                    <div className="w-1 h-24 bg-accent/30 mt-4" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-8">
                  <p className="text-accent text-sm font-semibold mb-2">
                    {exp.year}
                  </p>
                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-accent/80 font-medium mb-3">
                    {exp.company}
                  </p>
                  <p className="text-text-secondary leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
