import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { site } from "@/config/site";
import { applicationStages } from "@/data/content";
import { pageMetadata } from "@/lib/metadata";
import { Button, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { PageHero } from "@/components/sections";
import { TrackForm } from "@/components/track/TrackForm";

export const metadata = pageMetadata(
  "Track Your Personal Loan Application Status",
  "Check where your loan application is in our process with your email and 5-digit application ID.",
  "/track-loan",
);

type Props = { searchParams: Promise<{ id?: string | string[] }> };

export default async function TrackLoanPage({ searchParams }: Props) {
  const { id } = await searchParams;
  const initialId = typeof id === "string" ? id : "";

  return (
    <>
      <PageHero
        eyebrow="Application tracking"
        title={
          <>
            Track your loan <em className="text-saffron-300">application status</em>
          </>
        }
        description="Stay updated on your funding. Whether you applied to cover an unexpected auto repair, an emergency expense, a major purchase, or a rent payment, you can check your progress here at any time."
        actions={
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm text-pine-100/80">
            <ShieldCheck className="size-4 text-saffron-300" aria-hidden />
            Please don&apos;t send account passwords or full payment details by email.
          </p>
        }
      />

      <Section tone="cream">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="Application stages"
              title="Where is my application in the process?"
              description="Look up your application to see exactly which of these stages your file is in."
            />
            <ol className="mt-10 grid gap-3">
              {applicationStages.map((s, i) => (
                <li key={s.id} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-pine-900 font-display text-lg text-saffron-300">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-body">{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div id="lookup" className="scroll-mt-28 rounded-[2rem] border border-line bg-white p-7 shadow-lift sm:p-10 lg:sticky lg:top-28 lg:col-span-6">
            <Eyebrow>Secure application lookup</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">Check your application status</h2>
            <p className="mt-2 text-body">Enter the email you applied with and the application ID from your confirmation.</p>
            <div className="mt-8">
              <TrackForm initialId={initialId} />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              dark
              index="02"
              eyebrow="Customer success"
              title="Need help moving forward?"
              description="If your application is paused or you need help preparing for your underwriter specialist call, our customer success team is here to help, so your funding isn't held up by avoidable delays."
            />
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.phoneHref} size="lg">
                <Phone className="size-4" aria-hidden /> Call {site.phone}
              </Button>
              <Button href="/contact" variant="outline-light" size="lg" arrow>
                Contact us
              </Button>
            </div>
          </div>
          <ul className="space-y-5 rounded-[var(--radius-xl2)] border border-white/10 bg-white/[0.04] p-7 text-sm text-pine-100/80 lg:col-span-5">
            <li className="flex gap-4">
              <Clock className="mt-0.5 size-5 shrink-0 text-saffron-300" aria-hidden />
              <span>
                <span className="block font-semibold text-white">Support hours</span>
                {site.hours}
                <br />
                {site.saturdayHours}
              </span>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-0.5 size-5 shrink-0 text-saffron-300" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-0.5 size-5 shrink-0 text-saffron-300" aria-hidden />
              {site.address}
            </li>
            <li className="border-t border-white/10 pt-5">
              Have a question about starting an application?{" "}
              <Link href="/how-it-works" className="font-semibold text-saffron-300 hover:underline">
                See how it works
              </Link>
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}
