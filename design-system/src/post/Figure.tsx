import type { ReactNode } from "react";
import { cn } from "../cn";

export type FigureSize = "default" | "wide" | "full";

/** Width relative to the reading column. "wide" grows into the page margin, "full" spans the article. */
export const figureSizes: Record<FigureSize, string> = {
  default: "w-full",
  wide: "w-full lg:w-[calc(100%+11rem)]",
  full: "w-full lg:w-[calc(100%+11rem)] xl:w-[calc(100%+11rem)]",
};

export function FigureFrame({
  size = "default",
  caption,
  className,
  children,
}: {
  size?: FigureSize;
  caption?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={cn("not-prose my-10", figureSizes[size], className)}>
      {children}
      {caption && <figcaption className="mt-3 text-sm leading-relaxed text-faint text-pretty">{caption}</figcaption>}
    </figure>
  );
}

export type FigureProps = {
  /** Image, GIF or SVG. Files in content/media are served at /media/<name>. */
  src: string;
  /** Describe what the image shows. Use "" only for purely decorative images. */
  alt: string;
  /** Optional version shown in dark mode (useful for diagrams with a white background). */
  srcDark?: string;
  caption?: ReactNode;
  size?: FigureSize;
  /** Draw a hairline outline and rounded corners. Turn off for transparent diagrams and logos. */
  frame?: boolean;
  width?: number;
  height?: number;
  className?: string;
};

export function Figure({ src, alt, srcDark, caption, size, frame = true, width, height, className }: FigureProps) {
  return (
    <FigureFrame size={size} caption={caption} className={className}>
      <picture>
        {srcDark && <source srcSet={srcDark} media="(prefers-color-scheme: dark)" />}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={cn(
            "block h-auto w-full",
            frame && "rounded-lg bg-paper-alt outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10",
          )}
        />
      </picture>
    </FigureFrame>
  );
}
