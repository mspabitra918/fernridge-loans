import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-pine-grid text-white">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="font-display text-8xl font-medium text-saffron-300">404</p>
        <h1 className="mt-4 font-display text-4xl font-medium">This page is on its way.</h1>
        <p className="mt-4 max-w-lg text-pine-100/80">
          The page you&apos;re looking for doesn&apos;t exist yet or has moved. Head back home to check your rate.
        </p>
        <Button href="/" className="mt-8" arrow>
          Back to home
        </Button>
      </Container>
    </section>
  );
}
