import type { ReactNode } from "react";

/** Numbered steps with titles. Use <Step title="…">…</Step> inside. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="not-prose my-8 space-y-6 [counter-reset:step]">{children}</ol>;
}

export function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <li className="relative grid grid-cols-[2rem_1fr] gap-x-3 [counter-increment:step]">
      <span
        aria-hidden
        className="flex size-7 items-center justify-center rounded-full border border-line font-mono text-xs text-muted before:content-[counter(step)]"
      />
      <div>
        <p className="pt-0.5 font-medium text-ink">{title}</p>
        {children && <div className="is-prose mt-1.5 text-[0.975rem] leading-relaxed text-muted [&>*+*]:mt-3">{children}</div>}
      </div>
    </li>
  );
}
