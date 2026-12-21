import { ArrowUpRight, Star } from "lucide-react";
import { site } from "@/config/site";
import { homeFaqs, solutions, stats, trustBadges, whyUs } from "@/data/content";
import { Accordion, Button, Container, Eyebrow, FeatureCard, Section, SectionHeading, StatGrid } from "@/components/ui";
import { CtaBanner, LoanCalculator, ProcessSteps } from "@/components/sections";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-pine-grid text-white">
        <Container className="grid items-center gap-14 pt-16 pb-32 sm:pt-20 lg:grid-cols-12 lg:pb-40">
          <div className="lg:col-span-7">
            <Eyebrow dark>Personal loans · $2,000 – $35,000</Eyebrow>
            <h1 className="mt-6 font-display text-5xl leading-[0.98] font-medium tracking-tight text-balance sm:text-7xl">
              Fast personal loans for <em className="text-saffron-300">unexpected</em> expenses, nationwide.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-pine-100/80">
              {site.name} provides secure funding across the US for auto repairs, emergencies, major purchases,
              and rent. Check your rate in minutes with no hidden fees, and receive funds typically within 24 to
              48 hours.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.applyHref} size="lg" arrow>
                Check Your Rate
              </Button>
              <Button href="/how-it-works" variant="outline-light" size="lg">
                How it works
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-pine-100/80">
              {trustBadges.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2">
                  <Icon className="size-4 text-saffron-300" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative lg:col-span-5">
            <div aria-hidden className="absolute -inset-4 -rotate-3 rounded-[2rem] bg-saffron-400/15" />
            <LoanCalculator className="relative" />
          </div>
        </Container>
      </section>

      {/* Stats band overlapping hero */}
      <Container className="relative z-10 -mt-16 lg:-mt-20">
        <StatGrid stats={stats} />
      </Container>

      {/* 01 Solutions */}
      <Section id="solutions">
        <SectionHeading
          index="01"
          eyebrow="Solutions"
          title={
            <>
              Quick funding for life&apos;s <em className="text-pine-600">major</em> expenses
            </>
          }
          description="Flexible personal loans tailored for critical individual and family needs."
          action={
            <Button href={site.applyHref} variant="outline" arrow>
              Check your rate
            </Button>
          }
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {solutions.map((s, i) => (
            <FeatureCard key={s.title} {...s} index={`0${i + 1}`} className={i % 3 === 0 ? "md:bg-pine-50" : ""} />
          ))}
        </div>
      </Section>

      {/* 02 Process */}
      <Section id="process" tone="cream">
        <SectionHeading
          index="02"
          eyebrow="Process"
          title="A transparent 3-step online lending process"
          description="We've streamlined the application so you know exactly what to expect at every stage."
          action={
            <Button href="/how-it-works" variant="pine" arrow>
              See the full process
            </Button>
          }
        />
        <ProcessSteps className="mt-14" />
      </Section>

      {/* 03 Why us */}
      <Section id="why" tone="dark">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              dark
              index="03"
              eyebrow={`Why ${site.name}`}
              title="Lending designed around the US borrower"
              description="Clear terms, fast decisions, and security you can count on — from the first click to your first payment."
            />
            <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex gap-0.5 text-saffron-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden />
                ))}
              </div>
              <p className="text-sm text-pine-100/80">
                <span className="font-semibold text-white">$45M+ funded</span> for borrowers nationwide
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {whyUs.map((f) => (
              <FeatureCard key={f.title} {...f} variant="dark" />
            ))}
          </div>
        </div>
      </Section>

      {/* 04 FAQ */}
      <Section id="faq" tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading index="04" eyebrow="Questions" title="Common questions." />
            <p className="mt-5 leading-relaxed text-body">
              Can&apos;t find what you need? Call us at{" "}
              <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-pine-700 hover:underline">
                {site.phone}
              </a>
              .
            </p>
            <Button href="/faq" variant="outline" arrow className="mt-8">
              View all questions
            </Button>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={homeFaqs} />
          </div>
        </div>
      </Section>

      {/* 05 About */}
      <Section id="about" tone="paper" className="pb-0 sm:pb-0">
        <div className="grid items-center gap-12 rounded-[2rem] border border-line bg-white p-8 shadow-card sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="05"
              eyebrow="About"
              title="Modernizing loan access for responsible borrowers."
              description={`${site.name} was built to replace long lines and tedious paperwork with a clear 3-step online flow. Operating from Denver to serve borrowers nationwide, we prioritize data security, fair terms, and rapid disbursement.`}
            />
            <Button href="/about-us" variant="link" className="mt-6">
              Learn more about us <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {[
              { k: "Founded", v: "2019" },
              { k: "HQ", v: "Denver, CO" },
              { k: "Fixed APR", v: "10%" },
              { k: "Prepayment fees", v: "None" },
            ].map((item) => (
              <div key={item.k} className="rounded-2xl bg-paper p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{item.k}</p>
                <p className="mt-2 font-display text-2xl font-medium text-pine-900">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
