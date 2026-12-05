import type { ComponentProps, ElementType, ReactNode } from "react";
import { cn } from "../cn";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-3xl px-6", className)} {...props} />;
}

/** Small mono label used for section titles and metadata. */
export function Label({ as: Tag = "p", className, ...props }: ComponentProps<"p"> & { as?: ElementType }) {
  return (
    <Tag
      className={cn("font-mono text-xs font-normal uppercase tracking-[0.12em] text-faint", className)}
      {...props}
    />
  );
}

/**
 * The editorial section: a hairline on top, the label in a narrow
 * left column, the content on the right. Stacks on mobile.
 */
export function Section({
  label,
  id,
  className,
  children,
}: {
  label?: string;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("pb-16 sm:pb-24", className)}>
      <Container>
        <div className="grid gap-5 border-t border-line pt-8 sm:grid-cols-[8.5rem_1fr] sm:gap-10 sm:pt-10">
          <div>{label && <Label as="h2" className="sm:pt-1">{label}</Label>}</div>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}
