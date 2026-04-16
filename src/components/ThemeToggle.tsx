"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useInkyTransition } from "@/providers/ThemeTransition";

export default function ThemeToggle() {
  const { theme } = useTheme();
  const { triggerTransition } = useInkyTransition();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button className="label-mono-sm px-3 py-1.5 border-[0.5px] border-[var(--border)] text-[var(--text-muted)] min-w-[60px]">
        &nbsp;
      </button>
    );
  }

  return (
    <button
      onClick={triggerTransition}
      className="label-mono-sm px-3 py-1.5 border-[0.5px] border-[var(--border)] text-[var(--text-muted)] transition-colors duration-300 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
