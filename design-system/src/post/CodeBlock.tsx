"use client";

import { useRef, useState, type ComponentProps } from "react";

/**
 * Wraps a highlighted <pre> (from rehype-pretty-code) with a copy button.
 * Code fences in posts get this automatically.
 */
export function CodeBlock(props: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(ref.current?.innerText ?? "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="group/code relative">
      <pre ref={ref} {...props} />
      <button
        type="button"
        onClick={copy}
        className="absolute right-2.5 top-2.5 rounded-md border border-line bg-paper px-2 py-1 font-mono text-[0.75rem] text-muted opacity-0 transition-opacity hover:text-ink focus-visible:opacity-100 group-hover/code:opacity-100 [@media(hover:none)]:opacity-100"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span role="status" className="sr-only">{copied ? "Code copied to clipboard" : ""}</span>
    </div>
  );
}
