import { cn } from "@/lib/utils";

interface CoordinateLabelProps {
  lat: string;
  lng: string;
  className?: string;
}

export default function CoordinateLabel({
  lat,
  lng,
  className,
}: CoordinateLabelProps) {
  return (
    <div className={cn("label-mono-sm text-[var(--text-muted)]", className)}>
      <span>{lat}</span>
      <span className="mx-2 opacity-40">/</span>
      <span>{lng}</span>
    </div>
  );
}
