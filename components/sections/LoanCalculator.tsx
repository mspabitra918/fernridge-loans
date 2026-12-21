"use client";

import { useState } from "react";
import { BadgePercent } from "lucide-react";
import { loanTerms, site } from "@/config/site";
import { formatCurrency, loanSummary } from "@/lib/loan";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui";

type LoanCalculatorProps = { showTotals?: boolean; className?: string };

export function LoanCalculator({
  showTotals = false,
  className,
}: LoanCalculatorProps) {
  const { apr, minAmount, maxAmount, step, terms } = loanTerms;
  const [amount, setAmount] = useState<number>(loanTerms.defaultAmount);
  const [term, setTerm] = useState<number>(loanTerms.defaultTerm);
  const { monthly, totalInterest, totalPaid } = loanSummary(amount, apr, term);
  const fill = ((amount - minAmount) / (maxAmount - minAmount)) * 100;

  return (
    <div
      className={cn(
        "rounded-[1.75rem] bg-white p-6 text-ink shadow-lift ring-1 ring-ink/5 sm:p-8",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">Loan estimator</h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pine-100 px-3 py-1 text-xs font-semibold text-pine-800">
          <BadgePercent className="size-3.5" aria-hidden />
          Fixed {apr}% APR
        </span>
      </div>

      <div className="mt-8">
        <div className="flex items-baseline justify-between">
          <label
            htmlFor="loan-amount"
            className="text-sm font-medium text-body"
          >
            Amount
          </label>
          <output
            htmlFor="loan-amount"
            className="font-display text-3xl font-medium tracking-tight"
          >
            {formatCurrency(amount, true)}
          </output>
        </div>
        <input
          id="loan-amount"
          type="range"
          min={minAmount}
          max={maxAmount}
          step={step}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="range mt-4"
          style={{ "--fill": `${fill}%` } as React.CSSProperties}
        />
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{formatCurrency(minAmount, true)}</span>
          <span>{formatCurrency(maxAmount, true)}</span>
        </div>
      </div>

      <fieldset className="mt-7">
        <legend className="text-sm font-medium text-body">Term (months)</legend>
        <div className="mt-3 grid grid-cols-5 gap-1 rounded-full bg-cream p-1">
          {terms.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={term === t}
              onClick={() => setTerm(t)}
              className={cn(
                "rounded-full py-2 text-sm font-semibold transition-colors",
                term === t
                  ? "bg-pine-900 text-white shadow"
                  : "text-body hover:text-ink",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-7 rounded-2xl bg-pine-950 p-5 text-white">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-pine-200">
          Estimated monthly
        </p>
        <p
          className="mt-1 font-display text-4xl font-medium tracking-tight"
          aria-live="polite"
        >
          {formatCurrency(monthly)}
          <span className="ml-1 font-sans text-base font-normal text-pine-200">
            /mo
          </span>
        </p>
        {showTotals && (
          <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-sm">
            <div>
              <dt className="text-pine-200">Total interest</dt>
              <dd className="mt-0.5 font-semibold">
                {formatCurrency(totalInterest)}
              </dd>
            </div>
            <div>
              <dt className="text-pine-200">Total repaid</dt>
              <dd className="mt-0.5 font-semibold">
                {formatCurrency(totalPaid)}
              </dd>
            </div>
          </dl>
        )}
      </div>

      <Button
        href={`${site.applyHref}?amount=${amount}&term=${term}`}
        size="lg"
        arrow
        className="mt-6 w-full"
      >
        Apply for {formatCurrency(amount, true)}
      </Button>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted">
        Based on a fixed {apr}% APR. Final approval depends on eligibility
        verification.
      </p>
    </div>
  );
}
