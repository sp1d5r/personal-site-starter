import { Section } from "../components/Layout";
import { Heading, TextLink } from "../components/Typography";
import type { NavLink } from "../components/SiteChrome";

export type ContactProps = {
  label?: string;
  title: string;
  email: string;
  links?: NavLink[];
  id?: string;
};

export function Contact({ label = "Contact", title, email, links, id }: ContactProps) {
  return (
    <Section label={label} id={id}>
      <Heading as="h3" size="lg" className="max-w-[20ch]">
        {title}
      </Heading>
      <a
        href={`mailto:${email}`}
        className="group mt-6 inline-flex items-center gap-2 text-lg text-ink underline decoration-underline decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
      >
        {email}
        <span aria-hidden className="transition-transform motion-safe:group-hover:translate-x-1">→</span>
      </a>
      {links?.length ? (
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map((l) => (
            <TextLink key={l.href} href={l.href}>
              {l.label}
            </TextLink>
          ))}
        </div>
      ) : null}
    </Section>
  );
}
