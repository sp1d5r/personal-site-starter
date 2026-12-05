import type { ReactNode } from "react";
import { FigureFrame, type FigureSize } from "./Figure";

/** Turns share links into embeddable ones where we can (YouTube is switched to its no-cookie domain). */
function toEmbedUrl(url: string) {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?dnt=1`;
  if (/figma\.com\/(file|design|proto)\//.test(url)) return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  return url;
}

/** YouTube, Vimeo, Figma, CodePen, Loom… anything that offers an iframe. */
export function Embed({
  src,
  title,
  aspect = "16/9",
  caption,
  size = "wide",
}: {
  src: string;
  /** Describes the embed for screen readers, e.g. "Walkthrough of the Fieldnotes onboarding". */
  title: string;
  aspect?: "16/9" | "4/3" | "1/1" | "9/16";
  caption?: ReactNode;
  size?: FigureSize;
}) {
  return (
    <FigureFrame size={size} caption={caption}>
      <div className="overflow-hidden rounded-lg bg-paper-alt outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10" style={{ aspectRatio: aspect }}>
        <iframe
          src={toEmbedUrl(src)}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          className="block size-full border-0"
        />
      </div>
    </FigureFrame>
  );
}
