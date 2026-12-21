import { Check } from "lucide-react";
import { processSteps } from "@/data/content";
import { cn } from "@/lib/cn";

/** Three-step process with connected numbered markers and sub-step chips. */
export function ProcessSteps({ className }: { className?: string }) {
  return (
    <ol className={cn("relative grid gap-6 lg:grid-cols-3", className)}>
      <span
        aria-hidden
        className="absolute top-8 right-[16%] left-[16%] hidden h-px bg-line lg:block"
      />
      {processSteps.map((step) => (
        <li
          key={step.id}
          id={step.id}
          className="relative flex scroll-mt-28 flex-col rounded-[var(--radius-xl2)] border border-line bg-white p-7 shadow-card"
        >
          <div className="flex items-center gap-4">
            <span className="relative z-10 flex size-16 items-center justify-center rounded-full bg-pine-900 font-display text-2xl text-saffron-300 ring-8 ring-paper">
              {step.step}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Step {step.step}
            </span>
          </div>
          <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">
            {step.title}
          </h3>
          <p className="mt-3 leading-relaxed text-body">{step.description}</p>
          <ul className="mt-auto space-y-2 pt-6">
            {step.substeps.map((s) => (
              <li
                key={s.code}
                className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-sm"
              >
                <span className="font-mono text-xs text-pine-600">
                  {s.code}
                </span>
                <span className="font-medium text-ink">{s.label}</span>
                <Check className="ml-auto size-4 text-pine-500" aria-hidden />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
