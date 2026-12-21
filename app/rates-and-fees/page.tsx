import { Check, Info, Minus } from "lucide-react";
import { loanTerms } from "@/config/site";
import { fees, rateHighlights } from "@/data/content";
import { formatCurrency, loanSummary } from "@/lib/loan";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/cn";
import { Section, SectionHeading } from "@/components/ui";
import { CtaBanner, LoanCalculator, PageHero } from "@/components/sections";

export const metadata = pageMetadata(
  "Rates & Fees",
  "One fixed 10% APR for every loan, $0 origination fees and no prepayment penalties. See every fee in plain English.",
  "/rates-and-fees",
);

export default function RatesPage() {
  const example = { amount: 5000, term: 36 };
  const ex = loanSummary(example.amount, loanTerms.apr, example.term);

  return (
    <>
      <PageHero
        eyebrow="Rates & fees"
        title={
          <>
            Simple pricing. <em className="text-saffron-300">No surprises.</em>
          </>
        }
        description="One fixed 10% APR for every loan, disclosed before you sign. Here's everything you could pay — and everything you won't."
        aside={
          <dl className="grid grid-cols-2 gap-3">
            {rateHighlights.map((r) => (
              <div
                key={r.label}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-5"
              >
                <dt className="text-xs uppercase tracking-[0.16em] text-pine-200">
                  {r.label}
                </dt>
                <dd className="mt-2 font-display text-2xl font-medium text-white">
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section id="calculator" tone="cream">
        <div className="grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              index="01"
              eyebrow="Payment calculator"
              title="Estimate your monthly payment"
              description={`Adjust the amount and term to see your monthly payment. Every loan has the same fixed ${loanTerms.apr}% APR — it never changes over the life of the loan.`}
            />
            <aside className="mt-10 rounded-2xl border-l-4 border-saffron-500 bg-white p-6 shadow-card">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-saffron-600">
                <Info className="size-4" aria-hidden />
                Representative example
              </p>
              <p className="mt-3 leading-relaxed text-body">
                A {formatCurrency(example.amount, true)} loan with a{" "}
                {example.term}-month term at {loanTerms.apr}% APR would have{" "}
                {example.term} monthly payments of{" "}
                <strong className="text-ink">
                  {formatCurrency(ex.monthly)}
                </strong>
                , for a total of{" "}
                <strong className="text-ink">
                  {formatCurrency(ex.totalPaid)}
                </strong>{" "}
                ({formatCurrency(ex.totalInterest)} in interest).
              </p>
            </aside>
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <LoanCalculator showTotals />
          </div>
        </div>
      </Section>

      <Section id="fees" tone="white">
        <SectionHeading
          index="02"
          eyebrow="Fee schedule"
          title="Every fee, in plain English"
        />

        <div className="mt-12 overflow-hidden rounded-[var(--radius-xl2)] border border-line">
          <table className="w-full text-left">
            <caption className="sr-only">Fee schedule</caption>
            <thead className="hidden bg-pine-950 text-xs uppercase tracking-[0.16em] text-pine-100 sm:table-header-group">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Fee
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Charged?
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {fees.map((fee) => {
                const never = fee.charged === "Never";
                return (
                  <tr
                    key={fee.name}
                    className="flex flex-col gap-2 p-6 odd:bg-paper/60 sm:table-row sm:p-0"
                  >
                    <th
                      scope="row"
                      className="font-semibold text-ink sm:px-6 sm:py-5"
                    >
                      {fee.name}
                    </th>
                    <td className="sm:px-6 sm:py-5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                          never
                            ? "bg-pine-100 text-pine-800"
                            : "bg-saffron-100 text-saffron-600",
                        )}
                      >
                        {never ? (
                          <Check className="size-3.5" aria-hidden />
                        ) : (
                          <Minus className="size-3.5" aria-hidden />
                        )}
                        {fee.charged}
                      </span>
                    </td>
                    <td className="text-body sm:px-6 sm:py-5">{fee.details}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-muted">
          All loans are subject to credit approval, verification, and state
          availability. Your loan agreement contains the full terms and
          conditions.
        </p>
      </Section>

      <CtaBanner
        title="See if you qualify"
        description="It takes about 5 minutes and won't affect your credit score."
      />
    </>
  );
}
