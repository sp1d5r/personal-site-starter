"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../cn";
import { FigureFrame, type FigureSize } from "./Figure";
import { stageSurface } from "./Stage";

export type DemoProps = {
  /** What the animation shows, for screen readers. */
  label: string;
  caption?: ReactNode;
  size?: FigureSize;
  surface?: "plain" | "panel" | "grid";
  aspect?: string;
  className?: string;
  children: ReactNode;
};

/**
 * An animated scene built in HTML/CSS: the GIF replacement. Use the animate-*
 * utilities (animate-float, animate-draw, animate-orbit, animate-blink…) or your
 * own keyframes inside.
 *
 * - Pauses every CSS animation inside it with one button (WCAG 2.2.2).
 * - Starts paused when the visitor prefers reduced motion.
 * - Pauses itself while scrolled off screen.
 */
export function Demo({ label, caption, size, surface = "panel", aspect = "16/9", className, children }: DemoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setUserPaused(true);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const paused = userPaused || !visible;

  return (
    <FigureFrame size={size} caption={caption}>
      <div
        ref={ref}
        role="img"
        aria-label={label}
        data-paused={paused || undefined}
        style={{ aspectRatio: aspect }}
        className={cn("ds-demo relative overflow-hidden", stageSurface[surface], className)}
      >
        <div aria-hidden className="absolute inset-0 flex items-center justify-center p-6">
          {children}
        </div>
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? `Play animation: ${label}` : `Pause animation: ${label}`}
          className="absolute bottom-3 right-3 z-10 inline-flex size-9 items-center justify-center rounded-full border border-line bg-paper/90 text-ink backdrop-blur transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {userPaused ? (
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 translate-x-px" fill="currentColor"><path d="M4 2.5v11a1 1 0 0 0 1.5.86l9-5.5a1 1 0 0 0 0-1.72l-9-5.5A1 1 0 0 0 4 2.5Z" /></svg>
          ) : (
            <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="currentColor"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg>
          )}
        </button>
      </div>
    </FigureFrame>
  );
}
