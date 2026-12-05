import type { ReactNode } from "react";
import { FigureFrame, type FigureSize } from "./Figure";

export type TimelineItem = { date: string; title: string; body?: string };

/** Dated events down a vertical line. */
export function Timeline({ items, caption, size }: { items: TimelineItem[]; caption?: ReactNode; size?: FigureSize }) {
  return (
    <FigureFrame size={size} caption={caption}>
      <ol className="relative ml-1.5 border-l border-line">
        {items.map((it, i) => (
          <li key={i} className="relative pb-7 pl-6 last:pb-0">
            <span aria-hidden className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border border-faint bg-paper" />
            <p className="font-mono text-xs text-faint">{it.date}</p>
            <p className="mt-1 font-medium text-ink">{it.title}</p>
            {it.body && <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{it.body}</p>}
          </li>
        ))}
      </ol>
    </FigureFrame>
  );
}
