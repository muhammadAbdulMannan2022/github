"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Stars } from "@react-three/drei";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Frontend Dev @ JVAI", value: "2024 - Now" },
  { label: "Projects Completed", value: 25, suffix: "+" },
  { label: "Cups of Coffee", value: 200, suffix: "+" },
  { label: "Debug Nights", value: 999, suffix: "+" },
];

function FloatingParticles() {
  const groupRef = useRef<any>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.x += 0.0005;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 80 }).map((_, i) => {
        const x = (Math.random() - 0.5) * 8;
        const y = (Math.random() - 0.5) * 6;
        const z = (Math.random() - 0.5) * 8;
        const size = Math.random() * 0.07 + 0.02;
        return (
          <Sphere key={i} args={[size, 16, 16]} position={[x, y, z]}>
            <meshStandardMaterial
              emissive="#00ffff"
              emissiveIntensity={2}
              color="#00ffff"
            />
          </Sphere>
        );
      })}
    </group>
  );
}

export default function Stats() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (statsRef.current) {
      const items = statsRef.current.querySelectorAll(".stat-item .stat-value");
      items.forEach((el, i) => {
        const finalValue = parseInt(el.textContent || "0");
        if (!isNaN(finalValue)) {
          gsap.fromTo(
            { val: 0 },
            { val: finalValue },
            {
              duration: 2,
              ease: "power2.out",
              delay: i * 0.3,
              onUpdate: function () {
                el.textContent = Math.floor(this.targets()[0].val).toString();
              },
              scrollTrigger: {
                trigger: el,
                start: "top center+=100",
              },
            }
          );
        }
      });
    }
  }, []);

  return (
    <section className="relative  px-6 md:px-12 bg-linear-to-b from-black via-[#06080f] to-[#0a0a0a] overflow-hidden h-[600px] flex items-center justify-center">
      {/* 3D background */}
      <Canvas
        className="absolute inset-0 z-0"
        camera={{ position: [0, 0, 6], fov: 60 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" />
        <Stars
          radius={50}
          depth={30}
          count={5000}
          factor={4}
          fade
          speed={1.5}
        />
        <FloatingParticles />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>

      {/* overlay blur to make stats readable */}
      <div className="absolute h-[600px] inset-0 bg-linear-to-b from-[#0E0E0E] via-black/80 to-[#0E0E0E] z-10" />

      {/* stats content */}
      <div
        ref={statsRef}
        className="absolute h-[600px] top-0 z-20 max-w-6xl mx-auto text-center text-white"
      >
        <h2 className="text-5xl md:text-6xl font-bold mb-14 tracking-tight gradient-text">
          My Journey at <span className="text-cyan-400">JVAI</span> ⚡
        </h2>

        <div className="grid md:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:scale-105 transition-all duration-300"
            >
              <div className="stat-value text-4xl md:text-5xl font-bold text-cyan-400 mb-2">
                {stat.value}
              </div>
              <p className="text-gray-300">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-400 mt-12 text-lg">
          Just vibin’ between React renders & 3AM debugging sessions 💀💻
        </p>
      </div>
    </section>
  );
}
