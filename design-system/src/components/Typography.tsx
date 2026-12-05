import type { ComponentProps, ElementType } from "react";
import { cn } from "../cn";

const headingSizes = {
  xl: "text-[2.75rem] leading-[1.08] sm:text-[4.25rem]",
  lg: "text-3xl leading-tight sm:text-[2.6rem]",
  md: "text-2xl leading-snug",
} as const;

/** Serif display heading. */
export function Heading({
  as: Tag = "h2",
  size = "lg",
  className,
  ...props
}: ComponentProps<"h2"> & { as?: ElementType; size?: keyof typeof headingSizes }) {
  return (
    <Tag
      className={cn("font-display font-normal tracking-[-0.015em] text-balance", headingSizes[size], className)}
      {...props}
    />
  );
}

export function Text({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-[1.0625rem] leading-relaxed text-muted text-pretty", className)} {...props} />;
}

/** Inline link with a quiet underline that warms to the accent on hover. */
export function TextLink({ className, children, ...props }: ComponentProps<"a">) {
  const external = typeof props.href === "string" && /^(https?:|mailto:)/.test(props.href);
  return (
    <a
      className={cn(
        "group/link inline-flex items-baseline gap-1 text-ink underline decoration-underline decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent",
        className,
      )}
      {...(external && !props.href?.startsWith("mailto:") ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && (
        <span aria-hidden className="text-[0.8em] text-faint transition-transform motion-safe:group-hover/link:-translate-y-px motion-safe:group-hover/link:translate-x-px group-hover/link:text-accent">
          ↗
        </span>
      )}
    </a>
  );
}
