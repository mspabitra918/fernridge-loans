import { site } from "@/config/site";
import { milestones, stats, values } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import {
  Container,
  FeatureCard,
  Section,
  SectionHeading,
  StatGrid,
} from "@/components/ui";
import { CtaBanner, PageHero } from "@/components/sections";

export const metadata = pageMetadata(
  "About Us",
  "Modernizing loan access for responsible borrowers with secure technology, fair terms, and rapid disbursement.",
  "/about-us",
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        className="pb-16 lg:pb-20"
        eyebrow="About us"
        title={
          <>
            Modernizing loan access for{" "}
            <em className="text-saffron-300">responsible</em> borrowers.
          </>
        }
        description={`${site.name} was built to replace long lines and tedious paperwork with a clear 3-step online flow. Based in Denver, CO, we serve borrowers nationwide with secure technology, fair terms, and rapid disbursement.`}
      />
      <Container className="relative z-10 -mt-16 lg:-mt-20">
        <StatGrid stats={stats} />
      </Container>

      <Section id="mission">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="Our mission"
              title="Borrowing should be clear, fast, and fair."
            />
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-body lg:col-span-7 lg:pt-10">
            <p className="font-display text-2xl leading-snug text-ink">
              Unexpected expenses don&apos;t wait for a convenient moment. We
              believe getting help shouldn&apos;t mean hidden fees, confusing
              terms, or days of back-and-forth paperwork.
            </p>
            <p>
              That&apos;s why every offer shows your APR, monthly payment, and
              total cost upfront — before you commit to anything. No origination
              fees. No prepayment penalties. Just a straightforward loan.
            </p>
          </div>
        </div>
      </Section>

      <Section id="values" tone="cream">
        <SectionHeading
          index="02"
          eyebrow="What we value"
          title="The principles behind every loan"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <FeatureCard key={v.title} {...v} index={`0${i + 1}`} />
          ))}
        </div>
      </Section>

      <Section id="story" tone="dark">
        <SectionHeading
          dark
          index="03"
          eyebrow="Our story"
          title="Milestones"
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <li key={m.year} className="relative bg-pine-950 p-7">
              <span className="font-display text-5xl font-medium text-saffron-300">
                {m.year}
              </span>
              <span
                aria-hidden
                className="mt-5 block h-1 rounded-full bg-saffron-400"
                style={{ width: `${25 * (i + 1)}%` }}
              />
              <p className="mt-5 leading-relaxed text-pine-100/80">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner />
    </>
  );
}
