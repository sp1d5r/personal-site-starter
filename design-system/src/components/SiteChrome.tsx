import { Container } from "./Layout";

export type NavLink = { label: string; href: string };

export function SiteHeader({ name, links }: { name: string; links: NavLink[] }) {
  return (
    <header>
      <Container className="flex items-center justify-between py-8 text-sm">
        <a href="/" className="font-medium text-ink transition-colors hover:text-accent">
          {name}
        </a>
        <nav className="flex items-center gap-6 text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}

export function SiteFooter({ name, links }: { name: string; links: NavLink[] }) {
  return (
    <footer className="mt-8">
      <Container>
        <div className="flex flex-col gap-4 border-t border-line py-10 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {name}
        </p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        </div>
      </Container>
    </footer>
  );
}
