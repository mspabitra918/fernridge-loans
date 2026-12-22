"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  LockKeyhole,
  Phone,
} from "lucide-react";
import { site } from "@/config/site";
import { applicationStages } from "@/data/content";
import { formatCurrency } from "@/lib/loan";
import { cn } from "@/lib/cn";
import { Button, SubmitButton } from "@/components/ui";
import {
  emptyApplication,
  type ApplicationFormData,
  type FieldOf,
  type Section,
} from "./types";
import { SECTIONS, validateSection, type Errors } from "./validation";
import {
  BankingStep,
  ConsentStep,
  EmploymentStep,
  LoanStep,
  PersonalStep,
} from "./steps";

const STEP_META: Record<
  Section,
  { title: string; subtitle: string; phase: number }
> = {
  loan: {
    title: "Your loan",
    subtitle: "Choose an amount and term. You can change these later.",
    phase: 1,
  },
  personal: {
    title: "About you",
    subtitle: "We use this to verify your identity. It takes about 2 minutes.",
    phase: 1,
  },
  employment: {
    title: "Employment & income",
    subtitle: "Tell us how you earn and when you're paid.",
    phase: 1,
  },
  banking: {
    title: "Banking",
    subtitle: "Where we'll verify income and deposit your funds.",
    phase: 2,
  },
  consent: {
    title: "Review & submit",
    subtitle: "Check your details, then agree to the terms below.",
    phase: 3,
  },
};

const PHASES = [
  { n: 1, label: "Loan & personal" },
  { n: 2, label: "Banking" },
  { n: 3, label: "Review & receive funds" },
];

type Submitted = { applicationId: string; firstName: string; email: string };

export function ApplyWizard({
  initialAmount,
  initialTerm,
}: {
  initialAmount: number;
  initialTerm: number;
}) {
  const [data, setData] = useState<ApplicationFormData>(() =>
    emptyApplication(initialAmount, initialTerm),
  );
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<Section, Errors>>>({});
  const [pending, setPending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState<Submitted | null>(null);
  const [dirty, setDirty] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const firstRender = useRef(true);

  const section = SECTIONS[step];
  const meta = STEP_META[section];

  // Warn before leaving with unsaved answers (nothing is stored in the browser).
  useEffect(() => {
    if (!dirty || submitted) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty, submitted]);

  // Move focus to the new step's heading so screen readers announce it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, submitted]);

  function set<S extends Section>(s: S) {
    return <F extends FieldOf<S>>(
      field: F,
      value: ApplicationFormData[S][F],
    ) => {
      setDirty(true);
      setData((d) => ({ ...d, [s]: { ...d[s], [field]: value } }));
      setErrors((e) => {
        const se = e[s];
        if (!se?.[field] && !(field.startsWith("dob") && se?.dob)) return e;
        const next = { ...se };
        delete next[field];
        if (field.startsWith("dob")) delete next.dob;
        return { ...e, [s]: next };
      });
    };
  }

  function focusFirstError(s: Section, errs: Errors) {
    const key = Object.keys(errs)[0];
    if (!key) return;
    requestAnimationFrame(() => {
      const el =
        document.getElementById(`${s}-${key}`) ??
        document.getElementById(`loan-amount`);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  const goTo = (target: Section) => setStep(SECTIONS.indexOf(target));

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    setSubmitError("");
    const errs = validateSection(section, data);
    setErrors((e) => ({ ...e, [section]: errs }));
    if (Object.keys(errs).length) return focusFirstError(section, errs);

    if (step < SECTIONS.length - 1) {
      const next = step + 1;
      setStep(next);
      setMaxStep((m) => Math.max(m, next));
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/apply/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 422 && json.errors) {
        const all = json.errors as Partial<Record<Section, Errors>>;
        const first = SECTIONS.find((s) => all[s]);
        setErrors(all);
        if (first) {
          setStep(SECTIONS.indexOf(first));
          setSubmitError("Please fix the highlighted fields.");
          focusFirstError(first, all[first]!);
        }
        return;
      }
      if (!res.ok) throw new Error(json.error);
      setSubmitted(json as Submitted);
    } catch {
      setSubmitError(
        `We couldn't submit your application. Please try again, or call us at ${site.phone}.`,
      );
    } finally {
      setPending(false);
    }
  }

  if (submitted)
    return (
      <Success
        result={submitted}
        amount={data.loan.amount}
        headingRef={headingRef}
      />
    );

  const stepProps = { data, errors: errors[section] ?? {} };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12 pt-4">
      {/* Progress */}
      <aside className="lg:sticky lg:top-28 lg:col-span-4">
        <div className="rounded-2xl bg-white p-4 shadow-card lg:hidden ">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-ink">
              Step {meta.phase} of 3 · {PHASES[meta.phase - 1].label}
            </span>
            <span className="text-muted">
              {step + 1}/{SECTIONS.length}
            </span>
          </div>
          <div
            className="mt-3 h-2 overflow-hidden rounded-full bg-cream"
            aria-hidden
          >
            <div
              className="h-full rounded-full bg-pine-600 transition-all duration-500"
              style={{ width: `${((step + 1) / SECTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <nav
          aria-label="Application progress"
          className="hidden rounded-[var(--radius-xl2)] border border-line bg-white p-6 shadow-card lg:block"
        >
          <ol className="space-y-6">
            {PHASES.map((phase) => {
              const sections = SECTIONS.filter(
                (s) => STEP_META[s].phase === phase.n,
              );
              const phaseActive = meta.phase === phase.n;
              const phaseDone = sections.every(
                (s) => SECTIONS.indexOf(s) < step,
              );
              return (
                <li key={phase.n}>
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-full font-display text-base",
                        phaseDone
                          ? "bg-pine-600 text-white"
                          : phaseActive
                            ? "bg-pine-900 text-saffron-300"
                            : "bg-cream text-muted",
                      )}
                    >
                      {phaseDone ? (
                        <Check className="size-4" aria-hidden />
                      ) : (
                        phase.n
                      )}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        phaseActive || phaseDone ? "text-ink" : "text-muted",
                      )}
                    >
                      {phase.label}
                    </span>
                  </div>
                  <ul className="mt-2 ml-[17px] space-y-0.5 border-l border-line pl-6">
                    {sections.map((s) => {
                      const i = SECTIONS.indexOf(s);
                      const current = i === step;
                      const reachable = i <= maxStep;
                      return (
                        <li key={s}>
                          <button
                            type="button"
                            disabled={!reachable || current}
                            onClick={() => setStep(i)}
                            aria-current={current ? "step" : undefined}
                            className={cn(
                              "w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors",
                              current &&
                                "bg-pine-50 font-semibold text-pine-800",
                              !current &&
                                reachable &&
                                "text-body hover:bg-paper hover:text-ink",
                              !reachable && "cursor-default text-muted/70",
                            )}
                          >
                            {STEP_META[s].title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ol>
          <div className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-body">
            <p className="flex items-center gap-2">
              <LockKeyhole className="size-4 text-pine-600" aria-hidden />{" "}
              256-bit encryption
            </p>
            <p className="flex items-center gap-2">
              <Phone className="size-4 text-pine-600" aria-hidden /> Questions?{" "}
              <a
                href={site.phoneHref}
                className="font-semibold text-pine-700 hover:underline"
              >
                {site.phone}
              </a>
            </p>
          </div>
        </nav>
      </aside>

      {/* Form */}
      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        className="scroll-mt-28 rounded-[2rem] border border-line bg-white p-6 shadow-lift sm:p-10 lg:col-span-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pine-600">
          Step {meta.phase} · {PHASES[meta.phase - 1].label}
        </p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-2 font-display text-3xl font-medium tracking-tight outline-none sm:text-4xl"
        >
          {meta.title}
        </h2>
        <p className="mt-2 text-body">{meta.subtitle}</p>

        <div className="mt-8">
          {section === "loan" && <LoanStep {...stepProps} set={set("loan")} />}
          {section === "personal" && (
            <PersonalStep {...stepProps} set={set("personal")} />
          )}
          {section === "employment" && (
            <EmploymentStep {...stepProps} set={set("employment")} />
          )}
          {section === "banking" && (
            <BankingStep {...stepProps} set={set("banking")} />
          )}
          {section === "consent" && (
            <ConsentStep {...stepProps} set={set("consent")} goTo={goTo} />
          )}
        </div>

        {submitError && (
          <p
            role="alert"
            className="mt-8 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {submitError}
          </p>
        )}

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 font-semibold text-body hover:bg-paper hover:text-ink"
            >
              <ArrowLeft className="size-4" aria-hidden /> Back
            </button>
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted">
              <LockKeyhole className="size-4" aria-hidden /> No impact to your
              credit score
            </p>
          )}
          {step < SECTIONS.length - 1 ? (
            <button
              type="submit"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-pine-900 px-7 font-semibold text-white transition-colors hover:bg-pine-700"
            >
              Continue <ArrowRight className="size-4" aria-hidden />
            </button>
          ) : (
            <SubmitButton
              pending={pending}
              pendingLabel="Submitting…"
              variant="primary"
            >
              Submit application
            </SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}

function Success({
  result,
  amount,
  headingRef,
}: {
  result: Submitted;
  amount: number;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] border border-line bg-white p-8 text-center shadow-lift sm:p-14">
      <CheckCircle2 className="mx-auto size-14 text-pine-600" aria-hidden />
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 font-display text-4xl font-medium tracking-tight outline-none sm:text-5xl"
      >
        Application received
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-body">
        Thanks, {result.firstName}. We&apos;re reviewing your request for{" "}
        <strong className="text-ink">{formatCurrency(amount, true)}</strong>. A
        confirmation is on its way to{" "}
        <strong className="text-ink">{result.email}</strong>.
      </p>

      <div className="mx-auto mt-8 inline-flex items-center gap-4 rounded-2xl bg-pine-950 px-6 py-4 text-left text-white">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-pine-200">
            Your application ID
          </p>
          <p className="font-mono text-3xl font-semibold tracking-[0.2em] text-saffron-300">
            {result.applicationId}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            navigator.clipboard
              ?.writeText(result.applicationId)
              .then(() => setCopied(true))
          }
          className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
          aria-label="Copy application ID"
        >
          {copied ? (
            <Check className="size-4" aria-hidden />
          ) : (
            <Copy className="size-4" aria-hidden />
          )}
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">
        Keep this ID. You&apos;ll need it with your email to track your
        application.
      </p>

      <ol className="mx-auto mt-10 max-w-md space-y-3 text-left">
        {applicationStages.slice(0, 3).map((s, i) => (
          <li key={s.id} className="flex gap-3 text-sm">
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                i === 0 ? "bg-saffron-400 text-ink" : "bg-cream text-muted",
              )}
            >
              {i + 1}
            </span>
            <span>
              <span className="font-semibold text-ink">{s.title}</span>
              <span className="text-body"> · {s.description}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button
          href={`${site.trackHref}?id=${result.applicationId}`}
          variant="pine"
          size="lg"
          arrow
        >
          Track your application
        </Button>
        <Button href="/" variant="outline" size="lg">
          Back to home
        </Button>
      </div>
    </div>
  );
}
