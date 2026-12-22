import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { legalPages } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";
import { IconBadge, Section } from "@/components/ui";
import { PageHero } from "@/components/sections";

export const metadata = pageMetadata(
  "Legal",
  "Privacy policy, terms of service, fair lending, state licensing and e-sign disclosures.",
  "/legal",
);

export default function LegalIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Policies & disclosures"
        description="The terms, notices and licensing information that apply when you use our website and apply for a loan."
      />
      <Section tone="paper">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(legalPages).map(([slug, doc]) => (
            <li key={slug}>
              <Link
                href={`/legal/${slug}`}
                className="group flex h-full flex-col rounded-[var(--radius-xl2)] border border-line bg-white p-7 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-start justify-between">
                  <IconBadge icon={FileText} />
                  <ArrowUpRight className="size-5 text-muted transition group-hover:text-pine-700" aria-hidden />
                </div>
                <h2 className="mt-6 text-lg font-semibold text-ink">{doc.title}</h2>
                <p className="mt-2 leading-relaxed text-body">{doc.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
