import { Section } from "../components/Layout";

export type QuoteProps = { label?: string; quote: string; author: string; role?: string; id?: string };

export function Quote({ label = "Kind words", quote, author, role, id }: QuoteProps) {
  return (
    <Section label={label} id={id}>
      <figure>
        <blockquote className="font-display text-[1.65rem] leading-snug tracking-[-0.01em] text-ink text-balance sm:text-3xl">
          “{quote}”
        </blockquote>
        <figcaption className="mt-5 text-sm text-muted">
          {author}
          {role && <span className="text-faint"> · {role}</span>}
        </figcaption>
      </figure>
    </Section>
  );
}
