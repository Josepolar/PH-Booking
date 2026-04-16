"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { DESTINATIONS } from "@/lib/destinations";

gsap.registerPlugin(ScrollTrigger);

export default function CoordinateNav() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLDivElement>(null);
  const latRef = useRef<HTMLSpanElement>(null);
  const lngRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the coordinate column
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: coordRef.current,
        pinSpacing: false,
      });

      // Animate coordinates as user scrolls through each destination
      DESTINATIONS.forEach((dest, i) => {
        const card = document.querySelector(`[data-dest="${dest.id}"]`);
        if (!card) return;

        ScrollTrigger.create({
          trigger: card,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => updateCoords(dest.lat, dest.lng),
          onEnterBack: () => updateCoords(dest.lat, dest.lng),
        });
      });

      // Image reveal animations for each card
      gsap.utils.toArray<HTMLElement>(".coord-card-image").forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Parallax on card images
      gsap.utils.toArray<HTMLElement>(".coord-card-img-inner").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  function updateCoords(lat: string, lng: string) {
    if (latRef.current) latRef.current.textContent = lat;
    if (lngRef.current) lngRef.current.textContent = lng;
  }

  return (
    <section ref={sectionRef} className="relative min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Left: Fixed coordinate column */}
          <div className="hidden md:block md:col-span-3 relative">
            <div
              ref={coordRef}
              className="h-screen flex flex-col justify-center items-start pl-4"
            >
              {/* Vertical line */}
              <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-[var(--accent-primary)]" />

              <div className="space-y-4">
                <span className="label-mono-sm text-[var(--accent-primary)]">
                  Coordinates
                </span>
                <div className="space-y-1">
                  <div className="font-mono text-2xl tracking-wide text-[var(--text)]">
                    <span ref={latRef}>{DESTINATIONS[0].lat}</span>
                  </div>
                  <div className="font-mono text-2xl tracking-wide text-[var(--text)]">
                    <span ref={lngRef}>{DESTINATIONS[0].lng}</span>
                  </div>
                </div>
                <div className="label-mono-sm text-[var(--text-muted)] pt-4">
                  Scroll to navigate
                </div>
              </div>
            </div>
          </div>

          {/* Right: Destination cards */}
          <div className="md:col-span-9 space-y-0">
            {DESTINATIONS.map((dest, i) => (
              <div
                key={dest.id}
                data-dest={dest.id}
                className="min-h-screen flex items-center py-24 border-t-[0.5px] border-[var(--border)] first:border-t-0"
              >
                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                  {/* Image */}
                  <div className="coord-card-image overflow-hidden aspect-[4/5]">
                    <div className="coord-card-img-inner w-full h-full">
                      <Image
                        src={dest.imageLight}
                        alt={dest.name}
                        width={600}
                        height={750}
                        className="w-full h-full object-cover"
                        style={{ filter: "saturate(0.8) contrast(1.05)" }}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center space-y-6">
                    <div className="space-y-3">
                      <span className="label-mono text-[var(--accent-primary)]">
                        {dest.tag}
                      </span>
                      <h3 className="heading-display text-[clamp(2rem,5vw,4rem)] text-[var(--text)]">
                        {dest.name}
                      </h3>
                      <span className="label-mono-sm text-[var(--text-muted)]">
                        {dest.region}
                      </span>
                    </div>

                    {/* Mobile coordinates */}
                    <div className="md:hidden label-mono-sm text-[var(--text-muted)]">
                      {dest.lat} / {dest.lng}
                    </div>

                    <p className="text-[var(--text-muted)] leading-relaxed max-w-md">
                      {dest.description}
                    </p>

                    <button className="label-mono self-start px-8 py-3 border-[0.5px] border-[var(--border-strong)] text-[var(--text)] transition-colors duration-300 hover:bg-[var(--text)] hover:text-[var(--bg)] hover:border-[var(--text)]">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
