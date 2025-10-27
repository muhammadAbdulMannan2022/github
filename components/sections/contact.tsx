"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, OrbitControls } from "@react-three/drei";

gsap.registerPlugin(ScrollTrigger);

// Individual skill cube

// @ts-ignore
function SkillCube({ position, color, label }) {
  const meshRef = useRef<any>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!meshRef.current) return;
    meshRef.current.rotation.x = t * 0.3;
    meshRef.current.rotation.y = t * 0.5;
    meshRef.current.position.y = Math.sin(t + position[0]) * 0.3;
    meshRef.current.position.x = Math.cos(t + position[1]) * 0.3;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <MeshDistortMaterial color={color} distort={0.2} speed={2} />
    </mesh>
  );
}

// 3D background scene with multiple skill cubes
function Skills3DScene() {
  const skills = [
    { color: "#0cc", label: "React", pos: [-1.5, 0, 0] },
    { color: "#0cc", label: "React Native", pos: [1.5, 0, 0] },
    { color: "#fff", label: "GSAP", pos: [0, 1.5, -1] },
    { color: "#ffc", label: "UI/UX", pos: [0, -1.5, -1] },
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
      {skills.map((s, i) => (
        <SkillCube key={i} position={s.pos} color={s.color} label={s.label} />
      ))}
    </>
  );
}

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return;

    const tl = gsap.timeline();
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );

    const items = containerRef.current.querySelectorAll(".contact-item");
    gsap.fromTo(
      items,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center+=100",
        },
      }
    );

    gsap.to(containerRef.current, {
      y: 10,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-20 px-6 md:px-12 overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 w-full h-full -z-10  ">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <Skills3DScene />
        </Canvas>
      </div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/30 via-black/40 to-black/60 -z-5" />

      <div className="max-w-6xl mx-auto w-full relative z-10 bg-card-bg/60  backdrop-blur-sm ">
        {/* Title */}
        <h2
          ref={titleRef}
          className="text-5xl md:text-6xl font-bold mb-16 gradient-text text-center"
        >
          Let's Connect
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {[
              {
                icon: <Mail className="text-accent" size={24} />,
                title: "Email",
                link: "mailto:muhammadabdulmannan21@gmail.com",
                text: "muhammadabdulmannan21@gmail.com",
              },
              {
                icon: <Github className="text-accent" size={24} />,
                title: "GitHub",
                link: "https://github.com/muhammadAbdulMannan2022",
                text: "github.com/muhammadAbdulMannan2022",
              },
              {
                icon: <Linkedin className="text-accent" size={24} />,
                title: "LinkedIn",
                link: "https://www.linkedin.com/in/muhammad-abdul-mannan-625299280",
                text: "linkedin.com/in/muhammad-abdul-mannan-625299280",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="contact-item p-6 bg-card-bg/60 border border-border rounded-lg hover:border-accent hover:glow-box transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-3">
                  {item.icon}
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent transition-colors flex items-center gap-2"
                >
                  {item.text} <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6 bg-card-bg/60 p-6 rounded-lg backdrop-blur-sm border border-border"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                placeholder="Your name"
                className="w-full px-4 py-3 bg-card-bg/80 border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3 bg-card-bg/80 border border-border rounded-lg focus:border-accent focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Your message..."
                className="w-full px-4 py-3 bg-card-bg/80 border border-border rounded-lg focus:border-accent focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-dark transition-colors glow-box"
            >
              {isSubmitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-12 border-t border-border text-center text-text-secondary">
          <p>
            Fearless in front of the unknown. I pick up any tech, master it, and
            shape it into pixel-perfect, dimensional experiences.
          </p>
          <p className="mt-2 text-sm">Based in Bangladesh but open to all</p>
        </div>
      </div>
    </section>
  );
}
