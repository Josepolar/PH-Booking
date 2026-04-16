"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PullQuote() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate each line upward with stagger
      const lines = linesRef.current?.querySelectorAll(".quote-line");
      if (!lines) return;

      gsap.fromTo(
        lines,
        { y: 80, opacity: 0, rotateX: 20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      // Accent line grows from left
      gsap.fromTo(
        ".quote-accent-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const quoteLines = [
    "Travel is not about",
    "collecting destinations—",
    "it is about surrendering",
    "to geography.",
  ];

  return (
    <section
      ref={sectionRef}
      className="py-32 md:py-48 border-y-[0.5px] border-[var(--border)]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto text-center">
          {/* Accent line */}
          <div className="quote-accent-line w-24 h-px bg-[var(--accent-primary)] mx-auto mb-12 origin-left" />

          {/* Quote text — line by line for animation */}
          <div ref={linesRef} className="perspective-[1000px]">
            {quoteLines.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <div className="quote-line heading-display text-[clamp(2rem,5.5vw,5rem)] text-[var(--text)]">
                  {line}
                </div>
              </div>
            ))}
          </div>

          {/* Attribution */}
          <div className="mt-12 label-mono text-[var(--text-muted)]">
            — The Philippine Archive
          </div>
        </div>
      </div>
    </section>
  );
}
