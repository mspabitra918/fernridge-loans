"use client";

import { useState } from "react";
import { Check, LockKeyhole, RotateCcw } from "lucide-react";
import { applicationStages } from "@/data/content";
import { formatCurrency } from "@/lib/loan";
import { cn } from "@/lib/cn";
import { Field, SubmitButton, describedBy, digitsOnly, inputClass } from "@/components/ui";

type Result = {
  applicationId: string;
  firstName: string;
  amount: number;
  loanTerm: number;
  stage: string;
  submittedAt: string;
  updatedAt: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

export function TrackForm({ initialId = "" }: { initialId?: string }) {
  const [email, setEmail] = useState("");
  const [id, setId] = useState(digitsOnly(initialId, 5));
  const [errors, setErrors] = useState<{ email?: string; id?: string }>({});
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e: typeof errors = {};
    if (!EMAIL.test(email.trim())) e.email = "Enter the email you applied with.";
    if (!/^\d{5}$/.test(id)) e.id = "Enter your 5-digit application ID.";
    setErrors(e);
    setFormError("");
    if (Object.keys(e).length) {
      document.getElementById(e.email ? "track-email" : "track-id")?.focus();
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, applicationId: id }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(json.error ?? "Something went wrong. Please try again.");
        return;
      }
      setResult(json as Result);
    } catch {
      setFormError("We couldn't reach our servers. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  if (result) {
    const current = Math.max(0, applicationStages.findIndex((s) => s.id === result.stage));
    return (
      <div aria-live="polite">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Application #{result.applicationId}</p>
            <h3 className="mt-1 font-display text-3xl font-medium tracking-tight">Hi {result.firstName},</h3>
            <p className="mt-1 text-body">
              {formatCurrency(result.amount, true)} over {result.loanTerm} months
            </p>
          </div>
          <span className="rounded-full bg-pine-100 px-3 py-1 text-xs font-semibold text-pine-800">
            {applicationStages[current].title}
          </span>
        </div>

        <ol className="mt-8 space-y-0">
          {applicationStages.map((s, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <li key={s.id} className="relative flex gap-4 pb-6 last:pb-0" aria-current={active ? "step" : undefined}>
                {i < applicationStages.length - 1 && (
                  <span
                    aria-hidden
                    className={cn("absolute top-8 left-[15px] h-[calc(100%-2rem)] w-0.5", done ? "bg-pine-500" : "bg-line")}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                    done && "bg-pine-600 text-white",
                    active && "bg-saffron-400 text-ink ring-4 ring-saffron-100",
                    !done && !active && "border border-line bg-white text-muted",
                  )}
                >
                  {done ? <Check className="size-4" aria-hidden /> : i + 1}
                </span>
                <div className={cn(!done && !active && "opacity-60")}>
                  <p className="font-semibold text-ink">
                    {s.title}
                    <span className="sr-only">{done ? " (complete)" : active ? " (current)" : " (upcoming)"}</span>
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-body">{s.description}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 border-t border-line pt-5 text-sm text-muted">
          Submitted {fmtDate(result.submittedAt)} · Last updated {fmtDate(result.updatedAt)}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pine-700 underline-offset-4 hover:underline"
        >
          <RotateCcw className="size-4" aria-hidden /> Look up another application
        </button>
      </div>
    );
  }

  const idHint = "Your 5-digit ID is in your application confirmation email.";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <Field id="track-email" label="Email address" error={errors.email}>
        <input
          id="track-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("track-email", errors.email)}
          className={inputClass(!!errors.email)}
        />
      </Field>
      <Field id="track-id" label="Application ID" error={errors.id} hint={idHint}>
        <input
          id="track-id"
          inputMode="numeric"
          autoComplete="off"
          placeholder="e.g. 12345"
          value={id}
          onChange={(e) => setId(digitsOnly(e.target.value, 5))}
          aria-invalid={errors.id ? true : undefined}
          aria-describedby={describedBy("track-id", errors.id, idHint)}
          className={cn(inputClass(!!errors.id), "font-mono tracking-[0.2em]")}
        />
      </Field>

      {formError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {formError}
        </p>
      )}

      <SubmitButton pending={pending} pendingLabel="Searching…" variant="primary" className="w-full">
        Track my application
      </SubmitButton>
      <p className="flex items-center justify-center gap-2 text-center text-xs text-muted">
        <LockKeyhole className="size-3.5" aria-hidden />
        Your details are sent over a secure connection and only used to find your application.
      </p>
    </form>
  );
}
