import type { ReactNode } from "react";
import {
  Button,
  Contact,
  Container,
  Experience,
  GalleryBlock,
  Heading,
  Intro,
  Kbd,
  Label,
  List,
  PostList,
  Projects,
  Prose,
  Quote,
  Section,
  StatusDot,
  Text,
  TextLink,
} from "@starter/design-system";
import { MDXContent } from "../../lib/mdx";

export const metadata = { title: "Design", robots: { index: false } };

/* Internal page: a live catalogue of the design system. Not linked from the site.
   Post components are rendered from the same MDX snippet that's shown under them,
   so what you copy is exactly what you see. */

const swatches = [
  { name: "paper", use: "Page background" },
  { name: "paper-alt", use: "Panels, cards, diagram backgrounds" },
  { name: "ink", use: "Headings, strong text" },
  { name: "muted", use: "Body text" },
  { name: "faint", use: "Labels, captions, dates" },
  { name: "line", use: "Hairlines and borders" },
  { name: "underline", use: "Link underlines" },
  { name: "accent", use: "Highlights, one thing per screen" },
  { name: "positive", use: "Tips, success" },
  { name: "caution", use: "Warnings" },
];

const animations = [
  { name: "animate-float", use: "Gentle bob" },
  { name: "animate-draw", use: "Stroke draws itself" },
  { name: "animate-orbit", use: "Slow rotation" },
  { name: "animate-ping-soft", use: "Pulse ring" },
  { name: "animate-blink", use: "Cursor blink" },
  { name: "animate-fade-cycle", use: "Fades in and out" },
];

type Example = { id: string; name: string; use: string; code: string; note?: string; live?: boolean };

const postComponents: Example[] = [
  {
    id: "flow",
    name: "Flow",
    use: "A process in boxes and arrows. Turns vertical on phones.",
    code: `<Flow
  steps={["Brief", "Research", { label: "Promise", note: "the hard part" }, "Identity", "Launch"]}
  highlight={2}
  caption="A typical brand project."
/>`,
  },
  {
    id: "stage",
    name: "Stage",
    use: "A blank frame for any diagram you build from boxes and text. surface: plain, panel or grid.",
    code: `<Stage surface="grid" label="Three layers: promise, voice and visuals, touchpoints" caption="How a brand system stacks up.">
  <div className="grid gap-2 text-center text-sm">
    <div className="rounded-md border border-line bg-paper p-3 text-muted">Touchpoints</div>
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-md border border-line bg-paper p-3 text-ink">Voice</div>
      <div className="rounded-md border border-line bg-paper p-3 text-ink">Visuals</div>
    </div>
    <div className="rounded-md border border-accent bg-paper p-4 font-serif text-xl text-ink">The promise</div>
  </div>
</Stage>`,
  },
  {
    id: "demo",
    name: "Demo",
    use: "An animation, instead of a GIF. Pauses off screen, has a pause button, stays still for reduced motion.",
    code: `<Demo label="A circle draws itself while a dot floats beside it" caption="Built from a few lines of SVG.">
  <svg viewBox="0 0 320 180" className="h-full w-full">
    <circle cx="120" cy="90" r="48" pathLength="1" className="animate-draw fill-none stroke-ink [stroke-dasharray:1] [stroke-width:3]" />
    <circle cx="220" cy="90" r="10" className="animate-float fill-accent" />
  </svg>
</Demo>`,
  },
  {
    id: "timeline",
    name: "Timeline",
    use: "Dated milestones for a project or a career.",
    code: `<Timeline
  items={[
    { date: "Week 1", title: "Interviews", body: "Talked to twelve regulars." },
    { date: "Week 3", title: "First sketches" },
    { date: "Week 8", title: "Launch", body: "Live in all forty shops." },
  ]}
/>`,
  },
  {
    id: "figure",
    name: "Figure",
    use: "An image with a caption. size: default, wide or full. srcDark swaps the image in dark mode. A plain Markdown image ![alt](src \"caption\") becomes one too.",
    code: `<Figure src="/media/work/northwind-cover.svg" alt="Northwind Coffee logo on a dark brown background" caption="The new Northwind mark." />`,
  },
  {
    id: "gallery",
    name: "Gallery",
    use: "Two or three figures in a grid.",
    code: `<Gallery columns={3} caption="Process: sketch, refine, final.">
  <Figure src="/media/work/northwind-process-1.svg" alt="Rough sketch of the mark" />
  <Figure src="/media/work/northwind-process-2.svg" alt="Refined mark" />
  <Figure src="/media/work/northwind-process-3.svg" alt="Final mark" />
</Gallery>`,
  },
  {
    id: "compare",
    name: "Compare",
    use: "Before and after, side by side.",
    code: `<Compare
  before={{ src: "/media/work/northwind-process-1.svg", alt: "The original hand-drawn logo" }}
  after={{ src: "/media/work/northwind-process-3.svg", alt: "The redrawn logo" }}
  caption="Same wobble, holds up at 2cm."
/>`,
  },
  {
    id: "callout",
    name: "Callout",
    use: "A side note. type: note, tip or warning.",
    code: `<Callout type="tip">
Put the hard decision in the middle of the diagram and highlight it.
</Callout>

<Callout type="warning" title="Heads up">
Embeds load from other sites, so they're slower than everything else.
</Callout>`,
  },
  {
    id: "steps",
    name: "Steps",
    use: "Numbered instructions.",
    code: `<Steps>
  <Step title="Describe it">Tell Claude what the diagram should show.</Step>
  <Step title="Look at it">Open the post locally, in light and dark mode.</Step>
  <Step title="Tweak it">Edit the words directly in the post file.</Step>
</Steps>`,
  },
  {
    id: "code",
    name: "Code",
    use: "A normal Markdown code fence. Highlighted, with a copy button. Add title=\"…\" for a filename and {2} to highlight a line.",
    code: "```css title=\"styles.css\" {2}\n:root {\n  --accent: #b2431f;\n}\n```",
  },
  {
    id: "kbd",
    name: "Kbd",
    use: "Keyboard keys inside a sentence.",
    code: `Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search.`,
  },
  {
    id: "markdown",
    name: "Markdown",
    use: "Tables, footnotes, lists, quotes and links all work as plain Markdown.",
    code: `| | Image | HTML |
|---|---|---|
| Dark mode | Two files | Automatic |
| Fix a typo | Re-export | Edit text |

Diagrams are just markup.[^1]

[^1]: Which means search engines can read them too.`,
  },
  {
    id: "video",
    name: "Video",
    use: "A screen recording: a short silent .mp4 that loops like a GIF but can be paused. Put the file in content/media.",
    code: `<Video src="/media/posts/recording.mp4" title="Dragging a layer into place" caption="Recorded with the built-in screen recorder." />`,
    note: "Not shown live: needs a real .mp4 in content/media.",
    live: false,
  },
  {
    id: "embed",
    name: "Embed",
    use: "A YouTube, Vimeo or Figma link, embedded. YouTube uses its privacy-friendly domain.",
    code: `<Embed src="https://www.youtube.com/watch?v=VIDEO_ID" title="Talk: Brands are promises" />`,
    note: "Not shown live: needs a real link.",
    live: false,
  },
];

const toc = [
  { href: "#foundations", label: "Foundations" },
  { href: "#elements", label: "Elements" },
  { href: "#post-components", label: "Post components" },
  { href: "#page-blocks", label: "Page blocks" },
];

function Group({ id, title, intro, children }: { id: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <Container className="pb-6 pt-16 sm:pt-24">
        <Heading as="h2" size="lg">{title}</Heading>
        <Text className="mt-3 max-w-[34rem]">{intro}</Text>
      </Container>
      {children}
    </section>
  );
}

async function ComponentExample({ example }: { example: Example }) {
  return (
    <Section label={example.name} id={example.id}>
      <Text className="max-w-[34rem]">{example.use}</Text>
      {example.live !== false ? (
        <div className="prose mt-2 max-w-[34rem]">
          <MDXContent source={example.code} />
        </div>
      ) : (
        <p className="mt-4 text-sm text-faint">{example.note}</p>
      )}
      <details className="group mt-2">
        <summary className="cursor-pointer select-none font-mono text-xs uppercase tracking-[0.12em] text-faint hover:text-ink">
          Show code
        </summary>
        <div className="prose max-w-[34rem]">
          <MDXContent source={`~~~mdx\n${example.code}\n~~~`} />
        </div>
      </details>
    </Section>
  );
}

function BlockName({ type }: { type: string }) {
  return (
    <Container className="pt-12">
      <p className="font-mono text-xs text-faint">
        <span className="text-accent">{`"type": "${type}"`}</span>
      </p>
    </Container>
  );
}

export default function DesignPage() {
  return (
    <>
      <Container className="pb-4 pt-10 sm:pt-20">
        <Label className="mb-6">Design system</Label>
        <Heading as="h1" size="xl">Design</Heading>
        <Text className="mt-6 max-w-[34rem]">
          Everything the site is built from, live. Colours and fonts are tokens in{" "}
          <code className="font-mono text-sm">design-system/src/styles.css</code>. Post components work in any{" "}
          <code className="font-mono text-sm">.mdx</code> post or case study. Page blocks are what{" "}
          <code className="font-mono text-sm">content/pages</code> are made of.
        </Text>
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {toc.map((t) => (
              <li key={t.href}>
                <TextLink href={t.href}>{t.label}</TextLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <Group id="foundations" title="Foundations" intro="Change a token once and every page follows, in light and dark mode.">
        <Section label="Colour">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
            {swatches.map((s) => (
              <li key={s.name}>
                <div className="h-14 rounded-lg ring-1 ring-line" style={{ background: `var(--${s.name})` }} />
                <p className="mt-2 font-mono text-xs text-ink">{s.name}</p>
                <p className="text-xs text-faint">{s.use}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section label="Type">
          <div className="space-y-8">
            <div>
              <Label className="mb-2">Display · Instrument Serif</Label>
              <Heading size="xl">Look like yourself</Heading>
            </div>
            <div>
              <Heading size="lg">Section heading</Heading>
              <Heading size="md" className="mt-2">Small heading</Heading>
            </div>
            <div>
              <Label className="mb-2">Body · Geist</Label>
              <Text className="max-w-[34rem]">
                Body text sits in a calm grey so headlines can do the talking. It&rsquo;s set at 17px with generous
                leading for comfortable reading.
              </Text>
            </div>
            <div>
              <Label className="mb-2">Label · Geist Mono</Label>
              <Label>Selected work · 2026</Label>
            </div>
          </div>
        </Section>

        <Section label="Motion">
          <Text className="max-w-[34rem]">
            Ready-made animations for diagrams and demos. Add the class to any element inside a{" "}
            <TextLink href="#demo">Demo</TextLink>, which handles pausing and reduced motion for you.
          </Text>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {animations.map((a) => (
              <li key={a.name} className="rounded-lg border border-line bg-paper-alt p-4">
                <div className="flex h-16 items-center justify-center" aria-hidden>
                  {a.name === "animate-draw" ? (
                    <svg viewBox="0 0 40 40" className="size-10">
                      <circle cx="20" cy="20" r="16" pathLength="1" className="motion-safe:animate-draw fill-none stroke-ink [stroke-dasharray:1] [stroke-width:2.5]" />
                    </svg>
                  ) : a.name === "animate-orbit" ? (
                    <div className="relative size-10 motion-safe:animate-orbit">
                      <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 rounded-full bg-accent" />
                      <span className="absolute inset-1.5 rounded-full border border-line" />
                    </div>
                  ) : a.name === "animate-ping-soft" ? (
                    <span className="relative flex size-4">
                      <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping-soft" />
                      <span className="relative size-4 rounded-full bg-accent" />
                    </span>
                  ) : a.name === "animate-blink" ? (
                    <span className="font-mono text-ink">
                      type here<span className="motion-safe:animate-blink">▍</span>
                    </span>
                  ) : (
                    <span
                      className={`size-6 rounded-full bg-accent ${a.name === "animate-float" ? "motion-safe:animate-float" : "motion-safe:animate-fade-cycle"}`}
                    />
                  )}
                </div>
                <p className="mt-3 font-mono text-xs text-ink">{a.name}</p>
                <p className="text-xs text-faint">{a.use}</p>
              </li>
            ))}
          </ul>
        </Section>
      </Group>

      <Group id="elements" title="Elements" intro="Small pieces used everywhere.">
        <Section label="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button href="#elements">Solid button</Button>
            <Button href="#elements" variant="outline">Outline button</Button>
          </div>
        </Section>
        <Section label="Links">
          <div className="flex flex-wrap items-center gap-6">
            <TextLink href="/writing">Internal link</TextLink>
            <TextLink href="https://example.com">External link</TextLink>
          </div>
        </Section>
        <Section label="Status">
          <span className="inline-flex items-center gap-2.5 text-sm text-muted">
            <StatusDot /> Taking on projects for spring
          </span>
        </Section>
        <Section label="Keys">
          <Text>
            Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search.
          </Text>
        </Section>
      </Group>

      <Group
        id="post-components"
        title="Post components"
        intro={
          <>
            Use these in blog posts (<code className="font-mono text-sm">content/posts</code>) and case studies (
            <code className="font-mono text-sm">content/work</code>). Diagrams and animations are built in HTML, so they
            match the site, switch to dark mode and stay sharp.
          </>
        }
      >
        {postComponents.map((ex) => (
          <ComponentExample key={ex.id} example={ex} />
        ))}
      </Group>

      <Group
        id="page-blocks"
        title="Page blocks"
        intro={
          <>
            The sections pages are made of. Each one is a <code className="font-mono text-sm">type</code> in a{" "}
            <code className="font-mono text-sm">content/pages/*.json</code> file. Fields are listed in{" "}
            <code className="font-mono text-sm">content/README.md</code>.
          </>
        }
      >
        <BlockName type="intro" />
        <Intro
          eyebrow="Your name · City"
          headline="A one-sentence statement about what you do."
          bio="Two or three sentences of bio. Who you work with, and what you're good at."
          status="Taking on projects for spring"
          links={[{ label: "Email me", href: "#page-blocks" }]}
        />

        <BlockName type="projects" />
        <Projects
          label="Selected work"
          layout="cards"
          projects={[
            { title: "Northwind Coffee", description: "A rebrand for a growing roastery.", year: "2026", role: "Identity", image: "/media/work/northwind-cover.svg", href: "/work/northwind-coffee" },
            { title: "Fieldnotes launch", description: "Launch campaign for a notes app.", year: "2025", role: "Campaign", image: "/media/work/fieldnotes-cover.svg", href: "/work/fieldnotes-launch" },
          ]}
        />
        <Projects
          label="List layout"
          projects={[
            { title: "Common Ground", description: "Identity for a community co-working space.", year: "2024", role: "Identity" },
            { title: "Halden Studio", description: "Website copy for an architecture practice.", year: "2023", role: "Copy" },
          ]}
        />

        <BlockName type="gallery" />
        <GalleryBlock
          label="Gallery"
          columns={3}
          images={[
            { src: "/media/work/northwind-process-1.svg", alt: "Sketch", caption: "Sketch" },
            { src: "/media/work/northwind-process-2.svg", alt: "Refined", caption: "Refined" },
            { src: "/media/work/northwind-process-3.svg", alt: "Final", caption: "Final" },
          ]}
        />

        <BlockName type="posts" />
        <PostList
          posts={[
            { title: "Why my diagrams are made of HTML", href: "/writing/diagrams-in-html", date: "2026-12-01", dateLabel: "Dec 1, 2026" },
            { title: "A brand is a promise", href: "/writing/brand-is-a-promise", date: "2026-03-01", dateLabel: "Mar 1, 2026" },
          ]}
          more={{ label: "All writing", href: "/writing" }}
        />

        <BlockName type="list" />
        <List
          label="Now"
          items={[
            { title: "Reading", detail: "A book you're into" },
            { title: "Working on", detail: "A side project", href: "#page-blocks" },
          ]}
        />

        <BlockName type="experience" />
        <Experience
          roles={[
            { company: "Independent", role: "Brand designer & writer", period: "2021–Now" },
            { company: "A studio", role: "Senior designer", period: "2017–2021", description: "One line about what you did there." },
          ]}
        />

        <BlockName type="prose" />
        <Prose label="About" paragraphs={["A paragraph of plain text. Use as many as you like."]} />

        <BlockName type="quote" />
        <Quote quote="A short, specific testimonial from someone you've worked with." author="Their name" role="Their role, Company" />

        <BlockName type="contact" />
        <Contact title="Have a project in mind?" email="hello@example.com" links={[{ label: "LinkedIn", href: "https://www.linkedin.com/" }]} />
      </Group>
    </>
  );
}
