import type { ReactNode } from "react";
import { cn } from "../cn";
import { FigureFrame, type FigureSize } from "./Figure";

export type StageProps = {
  /** Describes the diagram for screen readers when its parts don't make sense read one by one. */
  label?: string;
  caption?: ReactNode;
  size?: FigureSize;
  /** "plain" has no background, "panel" sits on a soft panel (default), "grid" adds a dot grid. */
  surface?: "plain" | "panel" | "grid";
  aspect?: string;
  className?: string;
  children: ReactNode;
};

export const stageSurface = {
  plain: "",
  panel: "rounded-lg border border-line bg-paper-alt",
  grid: "rounded-lg border border-line bg-paper-alt bg-[radial-gradient(var(--line)_1px,transparent_1px)] [background-size:16px_16px]",
};

/**
 * A frame for a custom diagram built in HTML/SVG. Draw with Tailwind classes and
 * the design tokens (text-ink, border-line, bg-paper, text-accent…) so it follows
 * light and dark mode automatically.
 */
export function Stage({ label, caption, size, surface = "panel", aspect, className, children }: StageProps) {
  return (
    <FigureFrame size={size} caption={caption}>
      <div
        role={label ? "img" : undefined}
        aria-label={label}
        style={aspect ? { aspectRatio: aspect } : undefined}
        className={cn("relative overflow-hidden p-6 sm:p-8", stageSurface[surface], className)}
      >
        {children}
      </div>
    </FigureFrame>
  );
}
