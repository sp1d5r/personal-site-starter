import type { Metadata } from "next";
import { Container, Heading, Label, Text } from "@starter/design-system";
import { formatDate, getPosts } from "@/lib/collections.ts";

export const metadata: Metadata = { title: "Writing", description: "Notes, essays and things I've learned." };

export default async function WritingIndex() {
  const posts = await getPosts();
  const byYear = Map.groupBy(posts, (p) => p.date.getUTCFullYear());
  return (
    <Container className="pb-16 pt-10 sm:pt-20">
      <Label className="mb-6">Writing</Label>
      <Heading as="h1" size="xl">Notes &amp; essays</Heading>
      <Text className="mt-6 max-w-[32rem]">Things I&rsquo;ve learned, written down so I don&rsquo;t forget them.</Text>
      <div className="mt-16 space-y-12">
        {[...byYear].map(([year, list]) => (
          <section key={year} className="grid gap-4 border-t border-line pt-8 sm:grid-cols-[8.5rem_1fr] sm:gap-10">
            <Label as="h2" className="sm:pt-3">{year}</Label>
            <ul className="-mx-3">
              {list.map((p) => (
                <li key={p.slug}>
                  <a href={p.href} className="group block rounded-lg px-3 py-3 transition-colors hover:bg-paper-alt">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-ink transition-colors group-hover:text-accent">
                        {p.title}
                        {p.draft && <span className="ml-2 font-mono text-[0.65rem] uppercase tracking-widest text-accent">Draft</span>}
                      </span>
                      <time dateTime={p.date.toISOString()} className="shrink-0 font-mono text-xs text-faint">
                        {formatDate(p.date)}
                      </time>
                    </div>
                    <p className="mt-1 text-[0.95rem] text-muted">{p.description}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
