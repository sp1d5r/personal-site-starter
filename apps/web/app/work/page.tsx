import type { Metadata } from "next";
import { Container, Heading, Label, Projects, Text } from "@starter/design-system";
import { getWork } from "@/lib/collections.ts";

export const metadata: Metadata = { title: "Work", description: "Selected projects and case studies." };

export default async function WorkIndex() {
  const work = await getWork();
  return (
    <>
      <Container className="pb-16 pt-10 sm:pt-20">
        <Label className="mb-6">Work</Label>
        <Heading as="h1" size="xl">Selected work</Heading>
        <Text className="mt-6 max-w-[32rem]">A few projects I&rsquo;m proud of, and how they came together.</Text>
      </Container>
      <Projects
        label="Case studies"
        layout="cards"
        projects={work.map((w) => ({ title: w.title, description: w.description, year: w.year, role: w.role, href: w.href, image: w.cover }))}
      />
    </>
  );
}
