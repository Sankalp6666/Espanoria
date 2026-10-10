import { cn } from "@/lib/cn";

type GlowProps = {
  /** warm: saffron, pink and teal (default); cool: violet, pink and saffron; night: for navy sections. */
  variant?: "warm" | "cool" | "night";
  className?: string;
};

/** Soft, slowly drifting colour lights behind a section's content (decorative). */
export function Glow({ variant = "warm", className }: GlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        variant === "cool" && "glow-cool",
        variant === "night" && "glow-night",
        className,
      )}
    >
      <span className="glow-blob glow-blob-1" />
      <span className="glow-blob glow-blob-2" />
      <span className="glow-blob glow-blob-3" />
    </div>
  );
}
