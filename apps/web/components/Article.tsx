import type { ReactNode } from "react";
import { Container, Heading, Label } from "@starter/design-system";
import { MDXContent } from "@/lib/mdx.tsx";

type Link = { title: string; href: string };

/** Shared layout for blog posts and case studies. */
export function Article({
  back,
  title,
  meta,
  intro,
  cover,
  body,
  prev,
  next,
}: {
  back: Link;
  title: string;
  meta: ReactNode;
  intro?: string;
  cover?: ReactNode;
  body: string;
  prev?: Link | null;
  next?: Link | null;
}) {
  return (
    <article className="pb-16 pt-10 sm:pt-20">
      <Container>
        <a href={back.href} className="text-sm text-faint transition-colors hover:text-ink">
          ← {back.title}
        </a>
        <Heading as="h1" size="lg" className="mt-10 max-w-[22ch] sm:text-5xl sm:leading-[1.08]">
          {title}
        </Heading>
        {intro && <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">{intro}</p>}
        <Label as="div" className="mt-6">{meta}</Label>
        {cover}
        <div className="prose mt-12 max-w-[34rem]">
          <MDXContent source={body} />
        </div>
        {(prev || next) && (
          <nav aria-label="More" className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <a href={prev.href} className="group rounded-lg py-2">
                <Label as="span">Previous</Label>
                <span className="mt-1 block text-ink transition-colors group-hover:text-accent">{prev.title}</span>
              </a>
            ) : <span />}
            {next && (
              <a href={next.href} className="group rounded-lg py-2 sm:text-right">
                <Label as="span">Next</Label>
                <span className="mt-1 block text-ink transition-colors group-hover:text-accent">{next.title}</span>
              </a>
            )}
          </nav>
        )}
      </Container>
    </article>
  );
}
