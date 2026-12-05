import { Section } from "../components/Layout";

export type ListItem = { title: string; detail?: string; href?: string };

/** Simple rows for "Now", tools, clients, awards, speaking… Title on the left, detail on the right. */
export function List({ label, items, id }: { label?: string; items: ListItem[]; id?: string }) {
  return (
    <Section label={label} id={id}>
      <ul className="divide-y divide-line border-y border-line sm:-mt-3 sm:border-t-0">
        {items.map((it) => (
          <li key={it.title} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            {it.href ? (
              <a href={it.href} className="text-ink underline decoration-underline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                {it.title}
              </a>
            ) : (
              <span className="text-ink">{it.title}</span>
            )}
            {it.detail && <span className="text-[0.95rem] text-muted sm:text-right">{it.detail}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
