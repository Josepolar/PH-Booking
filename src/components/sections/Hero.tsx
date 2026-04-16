"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CoordinateLabel from "@/components/ui/CoordinateLabel";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on the background
      gsap.to(".hero-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Title entrance
      gsap.fromTo(
        titleRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: "power3.out",
          delay: 0.3,
        }
      );

      // Subtitle entrance
      gsap.fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.7,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-end"
    >
      {/* Background image — desaturated cinematic */}
      <div
        className="hero-bg absolute inset-0 w-full h-[120%] -top-[10%]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          filter: "saturate(0.7) contrast(1.05)",
        }}
      />

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pb-16 md:px-12 md:pb-24">
        {/* Coordinate label — top-right corner */}
        <CoordinateLabel
          lat="11.12° N"
          lng="119.33° E"
          className="absolute top-8 right-6 md:top-12 md:right-12"
        />

        <div className="space-y-6">
          <h1
            ref={titleRef}
            className="heading-display text-[clamp(3rem,10vw,8rem)] text-[var(--text)] opacity-0"
          >
            Discover the
            <br />
            Archipelago
          </h1>

          <div ref={subtitleRef} className="opacity-0 max-w-lg space-y-6">
            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
              7,641 islands. One platform. Navigate the Philippine archipelago
              through an editorial lens — from the limestone cathedrals of
              Palawan to the volcanic highlands of Batanes.
            </p>

            <div className="flex gap-4">
              <button className="label-mono px-8 py-3 border-[0.5px] bg-[var(--text)] text-[var(--bg)] border-[var(--text)] transition-colors duration-300 hover:bg-transparent hover:text-[var(--text)]">
                Explore
              </button>
              <button className="label-mono px-8 py-3 border-[0.5px] bg-transparent text-[var(--text)] border-[var(--border-strong)] transition-colors duration-300 hover:bg-[var(--text)] hover:text-[var(--bg)] hover:border-[var(--text)]">
                Archive
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical line accent */}
      <div className="hidden md:block absolute left-12 top-1/3 bottom-24 w-px bg-[var(--border-strong)]" />
    </section>
  );
}
