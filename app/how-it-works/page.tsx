import { Clock3, FileCheck2, LockKeyhole } from "lucide-react";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { Button, Section, SectionHeading } from "@/components/ui";
import {
  CtaBanner,
  PageHero,
  ProcessSteps,
  RequirementsList,
} from "@/components/sections";

export const metadata = pageMetadata(
  "How It Works",
  "From application to funding in three clear steps. Check your rate with a soft credit inquiry and know exactly what to expect.",
  "/how-it-works",
);

const highlights = [
  { icon: Clock3, label: "About 5 minutes to apply" },
  { icon: FileCheck2, label: "No paperwork uploads" },
  { icon: LockKeyhole, label: "Soft inquiry only to check" },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            From application to funding in{" "}
            <em className="text-saffron-300">three clear steps</em>
          </>
        }
        description="No branch visits, no paperwork piles. Check your rate with a soft credit inquiry and know exactly what to expect at every stage."
        actions={
          <Button href={site.applyHref} size="lg" arrow>
            Check Your Rate
          </Button>
        }
        aside={
          <ul className="space-y-3">
            {highlights.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-saffron-400 text-ink">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-medium">{label}</span>
              </li>
            ))}
          </ul>
        }
      />

      <Section tone="cream">
        <SectionHeading
          index="01"
          eyebrow="The process"
          title="Every stage, start to finish"
          description="Here's exactly what happens after you click Check Your Rate."
        />
        <ProcessSteps className="mt-14" />
      </Section>

      <Section id="requirements">
        <SectionHeading
          index="02"
          eyebrow="Before you start"
          title="What you'll need"
          description="Have these ready and most applicants finish in about 5 minutes."
        />
        <div className="mt-14">
          <RequirementsList />
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
