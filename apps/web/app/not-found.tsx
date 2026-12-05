import { Button, Container, Heading, Label, Text } from "@starter/design-system";

export default function NotFound() {
  return (
    <Container className="pb-24 pt-10 sm:pt-20">
      <Label className="mb-6">404</Label>
      <Heading as="h1" size="xl">Page not found</Heading>
      <Text className="mt-6 max-w-[32rem]">That page doesn’t exist, or it moved.</Text>
      <Button href="/" className="mt-10">Back home</Button>
    </Container>
  );
}
