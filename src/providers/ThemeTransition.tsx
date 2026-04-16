"use client";

import { useCallback, useRef } from "react";
import { gsap } from "gsap";
import { useTheme } from "next-themes";

export function useInkyTransition() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const { theme, setTheme } = useTheme();

  const triggerTransition = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const nextTheme = theme === "dark" ? "light" : "dark";
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      // Determine the color we're transitioning TO
      const nextBg = nextTheme === "dark" ? "#121212" : "#F9F7F2";

      // Create overlay
      const overlay = document.createElement("div");
      overlay.className = "theme-transition-overlay";
      overlay.style.backgroundColor = nextBg;
      overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
      document.body.appendChild(overlay);
      overlayRef.current = overlay;

      // Calculate max radius needed to cover the entire viewport
      const maxRadius = Math.ceil(
        Math.sqrt(
          Math.max(x, window.innerWidth - x) ** 2 +
            Math.max(y, window.innerHeight - y) ** 2
        )
      );

      gsap.to(overlay, {
        clipPath: `circle(${maxRadius}px at ${x}px ${y}px)`,
        duration: 0.6,
        ease: "power2.inOut",
        onUpdate: function () {
          // Swap theme at ~40% of the animation
          if (this.progress() >= 0.4 && overlay.dataset.swapped !== "true") {
            overlay.dataset.swapped = "true";
            setTheme(nextTheme);
          }
        },
        onComplete: () => {
          overlay.remove();
          overlayRef.current = null;
        },
      });
    },
    [theme, setTheme]
  );

  return { triggerTransition };
}
