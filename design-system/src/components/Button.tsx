import type { ComponentProps } from "react";
import { cn } from "../cn";

type Variant = "solid" | "outline";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-accent",
  outline: "border border-line text-ink hover:border-ink",
};

export type ButtonProps = ComponentProps<"a"> & { variant?: Variant };

export function Button({ variant = "solid", className, ...props }: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
