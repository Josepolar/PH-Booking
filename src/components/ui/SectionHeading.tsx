import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {label && (
        <span className="label-mono text-[var(--text-muted)]">{label}</span>
      )}
      <h2 className="heading-display text-[clamp(2.5rem,6vw,5rem)] text-[var(--text)]">
        {title}
      </h2>
    </div>
  );
}
