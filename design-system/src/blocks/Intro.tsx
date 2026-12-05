import { Container, Label } from "../components/Layout";
import { Heading, Text, TextLink } from "../components/Typography";
import { StatusDot } from "../components/StatusDot";
import type { NavLink } from "../components/SiteChrome";

export type IntroProps = {
  eyebrow?: string;
  headline: string;
  bio?: string;
  status?: string;
  avatar?: string;
  links?: NavLink[];
  id?: string;
};

/** The top of the homepage: a large serif statement and a short bio. */
export function Intro({ eyebrow, headline, bio, status, avatar, links, id }: IntroProps) {
  return (
    <section id={id} className="pb-20 pt-10 sm:pb-28 sm:pt-20">
      <Container>
        {avatar && (
          <img src={avatar} alt="" className="mb-10 size-14 rounded-full object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10" />
        )}
        {eyebrow && <Label className="mb-6">{eyebrow}</Label>}
        <Heading as="h1" size="xl" className="max-w-[18ch]">
          {headline}
        </Heading>
        {bio && <Text className="mt-8 max-w-[34rem] text-lg">{bio}</Text>}
        {(status || links?.length) && (
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            {status && (
              <span className="inline-flex items-center gap-2.5 text-muted">
                <StatusDot />
                {status}
              </span>
            )}
            {links?.map((l) => (
              <TextLink key={l.href} href={l.href}>
                {l.label}
              </TextLink>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
