import { Gauge, LockKeyhole, Timer } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { Container, Eyebrow } from "@/components/ui";
import { ApplyWizard } from "@/components/apply/ApplyWizard";
import { LOAN_TERMS } from "@/components/apply/options";
import { AMOUNT_STEP, MAX_AMOUNT, SLIDER_MIN } from "@/components/apply/types";

export const metadata = pageMetadata(
  "Apply for a Personal Loan",
  "Check your rate in about 5 minutes with no impact to your credit score. Personal loans from $2,000 to $35,000.",
  "/apply",
);

type Props = { searchParams: Promise<{ amount?: string | string[]; term?: string | string[] }> };

const one = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v);

/** Clamp ?amount= to the allowed range and step; fall back to $10,000. */
function initialAmount(raw?: string) {
  const n = Number(raw);
  if (!raw || !Number.isFinite(n)) return 10000;
  const clamped = Math.min(MAX_AMOUNT, Math.max(SLIDER_MIN, n));
  return Math.round(clamped / AMOUNT_STEP) * AMOUNT_STEP;
}

/** Snap ?term= to the nearest offered term (e.g. the calculator's 60 → 48); fall back to 36. */
function initialTerm(raw?: string) {
  const n = Number(raw);
  if (!raw || !Number.isFinite(n)) return 36;
  return LOAN_TERMS.reduce((best, t) => (Math.abs(t.value - n) < Math.abs(best - n) ? t.value : best), LOAN_TERMS[0].value);
}

const badges = [
  { icon: Timer, label: "About 5 minutes" },
  { icon: Gauge, label: "Soft credit check" },
  { icon: LockKeyhole, label: "256-bit encryption" },
];

export default async function ApplyPage({ searchParams }: Props) {
  const sp = await searchParams;

  return (
    <>
      <section className="bg-pine-grid text-white">
        <Container className="pt-14 pb-28 sm:pt-16">
          <Eyebrow dark>Apply now</Eyebrow>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-5xl">
            Check your rate in <em className="text-saffron-300">minutes</em>
          </h1>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-sm text-pine-100/80">
            {badges.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon className="size-4 text-saffron-300" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <div className="bg-cream pb-20 sm:pb-28">
        <Container className="-mt-16">
          <ApplyWizard initialAmount={initialAmount(one(sp.amount))} initialTerm={initialTerm(one(sp.term))} />
        </Container>
      </div>
    </>
  );
}
