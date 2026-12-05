import { Section } from "../components/Layout";

export type Role = { company: string; role: string; period: string; description?: string; href?: string };

export type ExperienceProps = { label?: string; roles: Role[]; id?: string };

export function Experience({ label = "Experience", roles, id }: ExperienceProps) {
  return (
    <Section label={label} id={id}>
      <ol className="space-y-7">
        {roles.map((r) => (
          <li key={`${r.company}-${r.period}`} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
            {/* Period comes first in reading order; on wide screens it moves to the trailing column. */}
            <p className="font-mono text-xs text-faint sm:order-last sm:pt-1">{r.period}</p>
            <div>
              <p className="text-ink">
                {r.role}{" "}
                <span className="text-muted">
                  at{" "}
                  {r.href ? (
                    <a
                      href={r.href}
                      className="underline decoration-underline underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {r.company}
                    </a>
                  ) : (
                    r.company
                  )}
                </span>
              </p>
              {r.description && <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{r.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
