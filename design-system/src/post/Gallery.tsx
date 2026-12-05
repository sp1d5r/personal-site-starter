import type { ReactNode } from "react";
import { cn } from "../cn";
import { FigureFrame, type FigureSize } from "./Figure";

/** A grid of <Figure>s. Put Figures inside it; give each its own alt text. */
export function Gallery({
  columns = 2,
  size = "wide",
  caption,
  children,
}: {
  columns?: 2 | 3;
  size?: FigureSize;
  caption?: ReactNode;
  children: ReactNode;
}) {
  return (
    <FigureFrame size={size} caption={caption}>
      <div
        className={cn(
          "grid gap-3 [&_figure]:my-0 [&_figure]:w-full",
          columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {children}
      </div>
    </FigureFrame>
  );
}
