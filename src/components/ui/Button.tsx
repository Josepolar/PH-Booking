import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

export default function Button({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "label-mono relative inline-flex items-center justify-center px-8 py-3 transition-colors duration-300",
        "border-[0.5px]", // Brutalist thin border
        variant === "primary" && [
          "bg-[var(--text)] text-[var(--bg)] border-[var(--text)]",
          "hover:bg-transparent hover:text-[var(--text)]",
        ],
        variant === "outline" && [
          "bg-transparent text-[var(--text)] border-[var(--border-strong)]",
          "hover:bg-[var(--text)] hover:text-[var(--bg)] hover:border-[var(--text)]",
        ],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
