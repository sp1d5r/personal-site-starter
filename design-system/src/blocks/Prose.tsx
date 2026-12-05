import { Section } from "../components/Layout";

export type ProseProps = { label?: string; paragraphs: string[]; id?: string };

export function Prose({ label, paragraphs, id }: ProseProps) {
  return (
    <Section label={label} id={id}>
      <div className="max-w-[36rem] space-y-5 text-[1.0625rem] leading-relaxed text-muted [&>p:first-child]:text-ink">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
