import { cn } from "@/lib/utils";

interface DividerProps {
  variant?: "line" | "tnalak";
  className?: string;
}

export default function Divider({ variant = "line", className }: DividerProps) {
  if (variant === "tnalak") {
    return (
      <div className={cn("w-full py-6", className)}>
        <svg
          viewBox="0 0 800 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-6 opacity-30"
          preserveAspectRatio="none"
        >
          {/* T'nalak diamond-chevron pattern */}
          <pattern
            id="tnalak-divider"
            x="0"
            y="0"
            width="48"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 0L48 12L24 24L0 12Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
            <path
              d="M24 4L40 12L24 20L8 12Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
          <rect
            width="800"
            height="24"
            fill="url(#tnalak-divider)"
            className="text-[var(--accent-primary)]"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full border-t-[0.5px] border-[var(--border)]",
        className
      )}
    />
  );
}
