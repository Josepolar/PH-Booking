"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Divider from "@/components/ui/Divider";

gsap.registerPlugin(ScrollTrigger);

const FEATURED = [
  {
    name: "Coron",
    region: "Palawan",
    image:
      "https://images.unsplash.com/photo-1573790387438-4da905039392?w=800&q=80",
    span: "col-span-1 md:col-span-2 row-span-2",
    aspect: "aspect-[3/4]",
  },
  {
    name: "Sagada",
    region: "Mountain Province",
    image:
      "https://images.unsplash.com/photo-1580974852861-c381510a47fe?w=800&q=80",
    span: "col-span-1",
    aspect: "aspect-square",
  },
  {
    name: "Apo Island",
    region: "Negros Oriental",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    span: "col-span-1",
    aspect: "aspect-square",
  },
  {
    name: "Banaue",
    region: "Ifugao",
    image:
      "https://images.unsplash.com/photo-1529245019870-59b249281fd3?w=800&q=80",
    span: "col-span-1 md:col-span-2",
    aspect: "aspect-[16/9]",
  },
];

export default function DestinationsGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger-reveal each grid item
      gsap.utils.toArray<HTMLElement>(".dest-grid-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            delay: i * 0.1,
          }
        );
      });

      // Image parallax within each grid item
      gsap.utils
        .toArray<HTMLElement>(".dest-grid-img")
        .forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.1 },
            {
              scale: 1,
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

  return (
    <section ref={sectionRef} className="py-32 md:py-48">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeading
          label="Featured"
          title="Beyond the Postcard"
          className="mb-16"
        />

        <Divider variant="tnalak" className="mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[var(--border)]">
          {FEATURED.map((dest) => (
            <div
              key={dest.name}
              className={`dest-grid-item ${dest.span} bg-[var(--bg)] group cursor-pointer`}
            >
              <div className="relative overflow-hidden border-[0.5px] border-[var(--border)] h-full">
                {/* Image */}
                <div className={`${dest.aspect} overflow-hidden`}>
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    width={800}
                    height={800}
                    className="dest-grid-img w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ filter: "saturate(0.75) contrast(1.05)" }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                {/* Overlay info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[var(--bg)] to-transparent">
                  <span className="label-mono-sm text-[var(--accent-primary)]">
                    {dest.region}
                  </span>
                  <h3 className="heading-display text-2xl md:text-3xl text-[var(--text)] mt-1">
                    {dest.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Divider variant="tnalak" className="mt-16" />
      </div>
    </section>
  );
}
