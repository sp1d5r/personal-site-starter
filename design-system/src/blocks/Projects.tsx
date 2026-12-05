import { Section } from "../components/Layout";
import { cn } from "../cn";

export type Project = {
  title: string;
  description: string;
  year?: string;
  role?: string;
  href?: string;
  /** Cover image for the "cards" layout. */
  image?: string;
};

export type ProjectsProps = {
  label?: string;
  projects: Project[];
  /** "list": compact text rows (default). "cards": a grid with cover images. */
  layout?: "list" | "cards";
  id?: string;
};

function Arrow() {
  return (
    <span
      aria-hidden
      className="ml-1.5 inline-block text-faint opacity-0 transition-[opacity,translate,color] group-hover:text-accent group-hover:opacity-100 motion-safe:group-hover:translate-x-0.5"
    >
      →
    </span>
  );
}

function Meta({ p }: { p: Project }) {
  return p.role ? <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-faint">{p.role}</p> : null;
}

function Wrap({ p, className, children }: { p: Project; className: string; children: React.ReactNode }) {
  return p.href ? (
    <a href={p.href} className={className}>
      {children}
    </a>
  ) : (
    <div className={className}>{children}</div>
  );
}

/** Selected work as text rows or image cards. Each item links when it has an href. */
export function Projects({ label = "Selected work", projects, layout = "list", id }: ProjectsProps) {
  if (layout === "cards") {
    return (
      <Section label={label} id={id}>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.title}>
              <Wrap p={p} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-paper-alt outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
                  {p.image && (
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-[scale] duration-500 ease-out motion-safe:group-hover:scale-[1.02]"
                    />
                  )}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-medium text-ink transition-colors group-hover:text-accent">
                    {p.title}
                    {p.href && <Arrow />}
                  </h3>
                  {p.year && <span className="shrink-0 font-mono text-xs text-faint">{p.year}</span>}
                </div>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{p.description}</p>
                <Meta p={p} />
              </Wrap>
            </li>
          ))}
        </ul>
      </Section>
    );
  }

  return (
    <Section label={label} id={id}>
      <ul className="-mx-3 sm:-mt-3">
        {projects.map((p) => (
          <li key={p.title}>
            <Wrap p={p} className={cn("group block rounded-lg px-3 py-4 transition-colors", p.href && "hover:bg-paper-alt")}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-medium text-ink transition-colors group-hover:text-accent">
                  {p.title}
                  {p.href && <Arrow />}
                </h3>
                {p.year && <span className="shrink-0 font-mono text-xs text-faint">{p.year}</span>}
              </div>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{p.description}</p>
              <Meta p={p} />
            </Wrap>
          </li>
        ))}
      </ul>
    </Section>
  );
}
