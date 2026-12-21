import { ShieldCheck } from "lucide-react";
import { site } from "@/config/site";
import { Button, Container } from "@/components/ui";

type CtaBannerProps = { title?: string; description?: string; label?: string };

export function CtaBanner({
  title = "Check your rate in 5 minutes.",
  description = "No impact to your credit score. No obligation to accept.",
  label = "Start your application",
}: CtaBannerProps) {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-saffron-400 px-8 py-14 sm:px-14 sm:py-16">
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="absolute -right-10 -bottom-16 size-80 text-saffron-300/70 sm:size-96"
          >
            <circle cx="140" cy="52" r="18" fill="currentColor" />
            <path d="M10 150 70 70l32 40 40-56 50 96Z" fill="currentColor" />
          </svg>
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl leading-tight font-medium tracking-tight text-ink sm:text-5xl">
                {title}
              </h2>
              <p className="mt-4 inline-flex items-center gap-2 text-lg text-ink/75">
                <ShieldCheck className="size-5" aria-hidden />
                {description}
              </p>
            </div>
            <Button href={site.applyHref} variant="pine" size="lg" arrow>
              {label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
