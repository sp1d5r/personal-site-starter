import type { ReactNode } from "react";
import { cn } from "../cn";

type Kind = "note" | "tip" | "warning";

const kinds: Record<Kind, { label: string; rule: string; text: string }> = {
  note: { label: "Note", rule: "border-ink", text: "text-ink" },
  tip: { label: "Tip", rule: "border-positive", text: "text-positive" },
  warning: { label: "Warning", rule: "border-caution", text: "text-caution" },
};

/** A highlighted aside. The label ("Note", "Tip", "Warning") carries the meaning, not just the colour. */
export function Callout({ type = "note", title, children }: { type?: Kind; title?: string; children: ReactNode }) {
  const k = kinds[type];
  return (
    <aside className={cn("not-prose my-8 rounded-r-lg border-l-2 bg-paper-alt px-5 py-4", k.rule)}>
      <p className={cn("font-mono text-xs uppercase tracking-[0.1em]", k.text)}>{title ?? k.label}</p>
      <div className="is-prose mt-2 text-[0.975rem] leading-relaxed text-ink [&>*+*]:mt-3 [&_a]:underline [&_a]:decoration-underline [&_a]:underline-offset-4 [&_code]:font-mono [&_code]:text-[0.875em]">
        {children}
      </div>
    </aside>
  );
}
