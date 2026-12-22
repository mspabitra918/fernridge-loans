import Link from "next/link";
import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { site } from "@/config/site";
import { faqCategories } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import { Accordion, Button, Eyebrow, Section } from "@/components/ui";
import { CtaBanner, PageHero } from "@/components/sections";

export const metadata = pageMetadata(
  "FAQ",
  `Answers about applying, verification, funding and repayment for ${site.name} personal loans.`,
  "/faq",
);

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((c) =>
      c.items.map((q) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      })),
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Frequently asked <em className="text-saffron-300">questions</em>
          </>
        }
        description="Everything you need to know about borrowing with us. Can't find your answer? Our support team is happy to help."
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="FAQ categories" className="lg:sticky lg:top-28">
              <Eyebrow>Categories</Eyebrow>
              <ul className="mt-5 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                {faqCategories.map((c, i) => (
                  <li key={c.id} className="shrink-0">
                    <a
                      href={`#${c.id}`}
                      className="group flex items-center gap-3 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-body transition-colors hover:border-pine-300 hover:text-ink lg:rounded-xl lg:border-transparent lg:bg-transparent lg:px-3 lg:py-2.5 lg:hover:bg-white"
                    >
                      <span className="hidden font-mono text-xs text-pine-600 lg:inline">0{i + 1}</span>
                      {c.title}
                      <span className="ml-auto hidden text-xs text-muted lg:inline">{c.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-10 hidden rounded-2xl border border-line bg-white p-6 shadow-card lg:block">
                <MessageCircleQuestion className="size-6 text-pine-600" aria-hidden />
                <p className="mt-4 font-semibold text-ink">Still have questions?</p>
                <p className="mt-1 text-sm leading-relaxed text-body">
                  Call{" "}
                  <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-pine-700 hover:underline">
                    {site.phone}
                  </a>{" "}
                  or send us a message.
                </p>
                <Button href="/contact" variant="outline" size="sm" arrow className="mt-5">
                  Contact support
                </Button>
              </div>
            </nav>
          </aside>

          <div className="space-y-16 lg:col-span-9">
            {faqCategories.map((c, i) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm text-muted italic">0{i + 1}</span>
                  <h2 id={`${c.id}-title`} className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                    {c.title}
                  </h2>
                </div>
                <div className="mt-6">
                  <Accordion items={c.items} defaultOpen={i === 0 ? 0 : null} />
                </div>
              </section>
            ))}

            <p className="flex flex-wrap items-center gap-x-2 rounded-2xl bg-cream px-6 py-5 text-body">
              Still have questions?
              <Link href="/contact" className="inline-flex items-center gap-1 font-semibold text-pine-700 hover:underline">
                Contact our support team <ArrowRight className="size-4" aria-hidden />
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
