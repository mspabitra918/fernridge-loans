import { Container, Eyebrow } from "@/components/ui";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
};

/** Hero for inner pages: dark pine band with optional right-hand aside. */
export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("bg-pine-grid text-white", className)}>
      <Container className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-12">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pine-100/80">
            {description}
          </p>
          {actions && (
            <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
          )}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </Container>
    </section>
  );
}
