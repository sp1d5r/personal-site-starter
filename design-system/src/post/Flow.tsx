import type { ReactNode } from "react";
import { cn } from "../cn";
import { FigureFrame, type FigureSize } from "./Figure";

export type FlowStep = string | { label: string; note?: string };

/**
 * A process diagram: boxes joined by arrows. Horizontal on wide screens,
 * vertical on phones. Rendered as an ordered list, so it reads in order.
 */
export function Flow({
  steps,
  highlight,
  direction = "row",
  caption,
  size,
}: {
  steps: FlowStep[];
  /** Index (from 0) of the step to emphasise. */
  highlight?: number;
  direction?: "row" | "column";
  caption?: ReactNode;
  size?: FigureSize;
}) {
  const row = direction === "row";
  return (
    <FigureFrame size={size} caption={caption}>
      <ol className={cn("flex flex-col items-stretch gap-0", row && "sm:flex-row sm:items-center")}>
        {steps.map((s, i) => {
          const step = typeof s === "string" ? { label: s } : s;
          const on = i === highlight;
          return (
            <li key={i} className={cn("flex flex-col items-center", row && "sm:flex-1 sm:flex-row")}>
              <div
                className={cn(
                  "w-full rounded-lg border px-4 py-3 text-center",
                  on ? "border-accent bg-paper text-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_15%,transparent)]" : "border-line bg-paper-alt text-ink",
                )}
              >
                <p className="text-[0.95rem] font-medium leading-snug">{step.label}</p>
                {step.note && <p className="mt-1 text-xs leading-snug text-faint">{step.note}</p>}
              </div>
              {i < steps.length - 1 && (
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className={cn("my-1 size-5 shrink-0 text-faint", row && "sm:mx-1 sm:my-0 sm:-rotate-90")}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </FigureFrame>
  );
}
