import { Figure, FigureFrame, type FigureSize } from "./Figure";
import type { ReactNode } from "react";

type Img = { src: string; alt: string };

/** Two images side by side, labelled Before and After (labels can be changed). */
export function Compare({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  caption,
  size = "wide",
}: {
  before: Img;
  after: Img;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: ReactNode;
  size?: FigureSize;
}) {
  return (
    <FigureFrame size={size} caption={caption}>
      <div className="grid gap-3 sm:grid-cols-2 [&_figure]:my-0">
        {[
          [beforeLabel, before],
          [afterLabel, after],
        ].map(([label, img]) => (
          <div key={label as string}>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.1em] text-faint">{label as string}</p>
            <Figure {...(img as Img)} />
          </div>
        ))}
      </div>
    </FigureFrame>
  );
}
