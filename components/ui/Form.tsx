import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

/** Base classes for text inputs, selects and textareas. */
export const inputClass = (invalid?: boolean) =>
  cn(
    "block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink shadow-[inset_0_1px_2px_rgb(14_31_26/0.04)] transition-colors placeholder:text-muted/70",
    "focus:border-pine-600 focus:outline-none focus:ring-4 focus:ring-pine-100",
    "disabled:cursor-not-allowed disabled:bg-cream",
    invalid ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-line hover:border-pine-300",
  );

type FieldProps = {
  id: string;
  label: React.ReactNode;
  error?: string;
  hint?: React.ReactNode;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Label + control + hint/error. The control should set aria-describedby={describedBy(id, error, hint)}. */
export function Field({ id, label, error, hint, optional, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
        <span>{label}</span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const describedBy = (id: string, error?: string, hint?: unknown) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

/** Pill-shaped submit button matching <Button variant="pine">. */
export function SubmitButton({
  pending,
  pendingLabel = "Sending…",
  className,
  variant = "pine",
  children,
}: {
  pending?: boolean;
  pendingLabel?: string;
  className?: string;
  variant?: "pine" | "primary";
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex h-14 items-center justify-center gap-2 rounded-full px-7 text-base font-semibold transition-colors disabled:cursor-wait disabled:opacity-70",
        variant === "pine"
          ? "bg-pine-900 text-white hover:bg-pine-700"
          : "bg-saffron-400 text-ink hover:bg-saffron-300 shadow-[0_6px_20px_-8px_rgb(235_165_42/0.8)]",
        className,
      )}
    >
      {pending && (
        <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {pending ? pendingLabel : children}
    </button>
  );
}

/** Formats digits as (555) 555-5555 while typing. */
export function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export const digitsOnly = (s: string, max?: number) => {
  const d = s.replace(/\D/g, "");
  return max ? d.slice(0, max) : d;
};
