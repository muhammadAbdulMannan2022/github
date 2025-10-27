// @ts-nocheck
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Github } from "lucide-react";
import ThreeDCanvas from "@/components/three-d-canvas";
import { CarScene } from "@/components/3d-models/car-scene";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "Offline Todo + Poem",
    description:
      "A chill productivity app that blends practicality and poetry. Manage your todos offline while fetching random poems — because even your tasks deserve some soul.",
    techStack: ["React Native", "SQLite", "Expo", "Poetry API"],
    link: "https://github.com/muhammadAbdulMannan2022/Offline_todo_with_poem",
    github: "https://github.com/muhammadAbdulMannan2022/Offline_todo_with_poem",
  },
  {
    name: "Time Management App",
    description:
      "Minimalist vibes, max focus. This time tracker helps you stay in the zone with reminders, notifications, and smooth UI transitions — built for flow, not chaos.",
    techStack: ["React Native", "Expo", "AsyncStorage"],
    link: "https://github.com/muhammadAbdulMannan2022/timeManagementApp",
    github: "https://github.com/muhammadAbdulMannan2022/timeManagementApp",
  },
  {
    name: "Garage Door Opener (MQTT)",
    description:
      "An IoT-powered React Native app that lets you open, close, and monitor your garage door in real-time using MQTT. Built with NativeWind, it looks good while doing smart stuff.",
    techStack: ["React Native", "Expo", "MQTT.js", "NativeWind"],
    link: "https://github.com/muhammadAbdulMannan2022/mqtt",
    github: "https://github.com/muhammadAbdulMannan2022/mqtt",
  },
  {
    name: "Portfolio (JVAI Edition)",
    description:
      "A 3D-animated portfolio powered by React Three Fiber, GSAP, and insane vibes. Dark-mode by default — because light mode burns my retinas.",
    techStack: ["React", "GSAP", "Three.js", "Tailwind CSS"],
    link: "https://github.com/muhammadAbdulMannan2022/portfolio",
    github: "https://github.com/muhammadAbdulMannan2022/portfolio",
  },
];

export default function Projects3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const projectCards =
      containerRef.current.querySelectorAll(".project-3d-card");

    // title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
        },
      }
    );

    // each project fade in
    projectCards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top center+=100",
          },
        }
      );
    });

    // floating background glow
    gsap.to(".floating-glow", {
      x: 80,
      y: -60,
      duration: 6,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <section
      id="projects-3d"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-20 px-6 md:px-12 overflow-hidden"
    >
      {/* background animated blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="floating-glow absolute top-1/3 left-0 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-3xl" />
        <div className="floating-glow absolute bottom-1/3 right-0 w-[28rem] h-[28rem] bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <h2
          ref={titleRef}
          className="text-5xl md:text-6xl font-bold mb-16 gradient-text"
        >
          Featured Projects
        </h2>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-3d-card grid md:grid-cols-2 gap-10 items-center"
            >
              {/* 3D Scene */}
              <div
                className={`relative h-80 rounded-2xl overflow-hidden border border-border bg-[#0b0b0b]/40 backdrop-blur-sm ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <ThreeDCanvas className="w-full h-full">
                  <CarScene />
                </ThreeDCanvas>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0b0b0b]/80" />
              </div>

              {/* Project Info */}
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <h3
                  className="text-3xl font-bold mb-3"
                  style={{ color: project.color }}
                >
                  {project.name}
                </h3>
                <p className="text-text-secondary mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full border"
                      style={{
                        borderColor: project.color,
                        color: project.color,
                        background: `${project.color}15`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
