import { Section } from "../components/Layout";
import { TextLink } from "../components/Typography";

export type PostSummary = { title: string; href: string; date: string; dateLabel: string };

export type PostListProps = {
  label?: string;
  posts: PostSummary[];
  /** Optional "All writing" link shown under the list. */
  more?: { label: string; href: string };
  id?: string;
};

export function PostList({ label = "Writing", posts, more, id }: PostListProps) {
  return (
    <Section label={label} id={id}>
      <ul className="-mx-3 sm:-mt-2.5">
        {posts.map((p) => (
          <li key={p.href}>
            <a
              href={p.href}
              className="group flex items-baseline gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-paper-alt"
            >
              <span className="text-ink transition-colors group-hover:text-accent">{p.title}</span>
              <span aria-hidden className="mx-1 hidden flex-1 translate-y-[-0.3em] border-b border-dotted border-line sm:block" />
              <time dateTime={p.date} className="ml-auto shrink-0 font-mono text-xs text-faint sm:ml-0">
                {p.dateLabel}
              </time>
            </a>
          </li>
        ))}
      </ul>
      {more && (
        <p className="mt-6 text-sm">
          <TextLink href={more.href}>{more.label}</TextLink>
        </p>
      )}
    </Section>
  );
}
