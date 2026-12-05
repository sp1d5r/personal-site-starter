import { cn } from "../cn";

/** A small pulsing dot, e.g. for "Available for new projects". */
export function StatusDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex size-2", className)} aria-hidden>
      <span className="absolute inline-flex size-full motion-safe:animate-ping rounded-full bg-positive opacity-50" />
      <span className="relative inline-flex size-2 rounded-full bg-positive" />
    </span>
  );
}
