//@ts-nocheck
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  // {
  //   name: "Abdullah",
  //   role: "Frontend Developer & UI/UX Creator",
  //   company: "Self",
  //   text: "I craft interactive and high-performance web and mobile apps using React and React Native. I focus on creating smooth animations, intuitive experiences, and reusable components that scale.",
  //   rating: 5,
  // },
  {
    name: "Client A",
    role: "Product Lead",
    company: "Tech Innovations Co.",
    text: "Abdullah’s expertise in React Native and GSAP brought our app to life. His code is clean, maintainable, and his animations are next-level. The UX improvements alone boosted user engagement significantly.",
    rating: 5,
  },
  {
    name: "Client B",
    role: "CEO",
    company: "Digital Solutions Ltd.",
    text: "Abdullah understands both design and code. From optimizing app performance to creating smooth interactive components, he made our dashboard intuitive, responsive, and visually stunning.",
    rating: 5,
  },
  {
    name: "Client C",
    role: "CTO",
    company: "Web Creatives",
    text: "His knowledge of React ecosystem and frontend architecture is impressive. Abdullah consistently delivers pixel-perfect, performant interfaces and highly interactive animations.",
    rating: 5,
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".testimonial-card");

    // Title animation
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

    // 3D Card animation
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80, rotationY: -15, rotationX: 10 },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          rotationX: 0,
          duration: 0.8,
          delay: index * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top center+=100",
          },
        }
      );

      // Add hover 3D tilt
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width - 0.5) * 20;
        const py = (y / rect.height - 0.5) * -20;
        gsap.to(card, {
          rotationY: px,
          rotationX: py,
          scale: 1.05,
          duration: 0.3,
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, { rotationY: 0, rotationX: 0, scale: 1, duration: 0.5 });
      });
    });
  }, []);

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="relative min-h-screen flex items-center py-20 px-6 md:px-12 perspective-[2000px]"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <h2
          ref={titleRef}
          className="text-5xl md:text-6xl font-bold mb-16 gradient-text text-center"
        >
          What I & Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card p-8 bg-card-bg border border-border rounded-lg hover:border-accent hover:glow-box transition-all duration-300 cursor-pointer"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-text-secondary mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-accent">{testimonial.role}</p>
                <p className="text-sm text-text-secondary">
                  {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
