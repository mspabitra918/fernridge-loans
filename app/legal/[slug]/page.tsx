import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { footerNav } from "@/config/site";
import { legalPages, type LegalBlock, type LegalSlug } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/cn";
import { Container, Eyebrow } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

const isSlug = (s: string): s is LegalSlug => Object.hasOwn(legalPages, s);

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legalPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!isSlug(slug)) return {};
  const doc = legalPages[slug];
  return pageMetadata(doc.title, doc.description, `/legal/${slug}`);
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{block}</p>;
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-pine-500">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const doc = legalPages[slug];
  const legalLinks = footerNav.find((g) => g.title === "Legal")?.links ?? [];

  return (
    <>
      <section className="bg-pine-grid text-white">
        <Container className="py-16 sm:py-20">
          <Link
            href="/legal"
            className="inline-flex items-center gap-1.5 text-sm text-pine-100/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" aria-hidden /> Legal
          </Link>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl">
            {doc.title}
          </h1>
          <p className="mt-5 inline-flex items-center gap-2 text-sm text-pine-100/70">
            <CalendarDays className="size-4 text-saffron-300" aria-hidden />
            Last updated{" "}
            <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
          </p>
        </Container>
      </section>

      <div className="bg-paper py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="space-y-10 lg:sticky lg:top-28">
              <nav aria-label="On this page">
                <Eyebrow>On this page</Eyebrow>
                <ol className="mt-4 space-y-1 border-l border-line text-sm">
                  {doc.sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-body transition-colors hover:border-pine-600 hover:text-ink"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              {/* <nav aria-label="Legal documents" className="hidden lg:block">
                <Eyebrow>Legal documents</Eyebrow>
                <ul className="mt-4 space-y-1 text-sm">
                  {legalLinks.map((l) => {
                    const active = l.href === `/legal/${slug}`;
                    return (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "block rounded-lg px-3 py-2 transition-colors",
                            active ? "bg-pine-100 font-semibold text-pine-800" : "text-body hover:bg-white hover:text-ink",
                          )}
                        >
                          {l.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav> */}
            </div>
          </aside>

          <article className="rounded-[2rem] border border-line bg-white p-7 shadow-card sm:p-12 lg:col-span-8 xl:col-span-9">
            <p className="font-display text-xl leading-relaxed text-ink sm:text-2xl">
              {doc.intro}
            </p>
            <div className="mt-10 space-y-12">
              {doc.sections.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  aria-labelledby={`${s.id}-h`}
                  className="scroll-mt-28"
                >
                  <h2
                    id={`${s.id}-h`}
                    className="flex items-baseline gap-3 text-xl font-semibold text-ink sm:text-2xl"
                  >
                    <span className="font-mono text-sm text-pine-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </h2>
                  <div className="mt-4 space-y-4 leading-relaxed text-body">
                    {s.blocks.map((b, j) => (
                      <Block key={j} block={b} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </Container>
      </div>
    </>
  );
}
