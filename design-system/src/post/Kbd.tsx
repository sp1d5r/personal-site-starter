import type { ReactNode } from "react";

/** A keyboard key, e.g. <Kbd>⌘</Kbd> <Kbd>K</Kbd> */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex min-w-[1.6em] items-center justify-center rounded border border-b-2 border-line bg-paper-alt px-1.5 py-px font-mono text-[0.8em] text-ink">
      {children}
    </kbd>
  );
}
