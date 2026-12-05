"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../cn";
import { FigureFrame, type FigureSize } from "./Figure";

export type VideoProps = {
  /** An .mp4 or .webm. Prefer this over GIFs: 5–10x smaller, and visitors can pause it. */
  src: string;
  /** Short description of what the clip shows, read by screen readers. */
  title: string;
  /** Still image shown before playback and when motion is reduced. */
  poster?: string;
  caption?: ReactNode;
  size?: FigureSize;
  frame?: boolean;
  /** Loop silently like a GIF (default). Set false for a normal video with controls. */
  loop?: boolean;
  width?: number;
  height?: number;
};

/**
 * A GIF-style looping clip. Plays only while on screen, never autoplays when the
 * visitor has asked for reduced motion, and always has a pause button (WCAG 2.2.2).
 */
export function Video({ src, title, poster, caption, size, frame = true, loop = true, width, height }: VideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !loop) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [loop]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <FigureFrame size={size} caption={caption}>
      <div className={cn("relative", frame && "overflow-hidden rounded-lg bg-paper-alt outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10")}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          aria-label={title}
          width={width}
          height={height}
          muted={loop}
          loop={loop}
          playsInline
          preload="metadata"
          controls={!loop}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="block h-auto w-full"
        />
        {loop && (
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? `Pause: ${title}` : `Play: ${title}`}
            className="absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-ink/80 text-paper backdrop-blur transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {playing ? (
              <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="currentColor"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg>
            ) : (
              <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 translate-x-px" fill="currentColor"><path d="M4 2.5v11a1 1 0 0 0 1.5.86l9-5.5a1 1 0 0 0 0-1.72l-9-5.5A1 1 0 0 0 4 2.5Z" /></svg>
            )}
          </button>
        )}
      </div>
    </FigureFrame>
  );
}
