"use client";

import { useState } from "react";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/cn";
import { Field, describedBy, digitsOnly, inputClass } from "@/components/ui";
import type { Option } from "./options";

type Common = {
  id: string;
  label: React.ReactNode;
  error?: string;
  hint?: React.ReactNode;
  optional?: boolean;
  className?: string;
};

const aria = (id: string, error?: string, hint?: unknown) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": describedBy(id, error, hint),
});

export function TextInput({
  id,
  label,
  error,
  hint,
  optional,
  className,
  value,
  onChange,
  prefix,
  ...rest
}: Common & {
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "id" | "prefix">) {
  return (
    <Field id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted">{prefix}</span>
        )}
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...aria(id, error, hint)}
          className={cn(inputClass(!!error), prefix && "pl-8")}
          {...rest}
        />
      </div>
    </Field>
  );
}

/** Whole-number input backed by a number (NaN = empty). */
export function NumberInput({
  value,
  onChange,
  maxDigits = 7,
  ...rest
}: Common & { value: number; onChange: (v: number) => void; maxDigits?: number; prefix?: string }) {
  return (
    <TextInput
      {...rest}
      inputMode="numeric"
      autoComplete="off"
      value={Number.isFinite(value) ? String(value) : ""}
      onChange={(v) => {
        const d = digitsOnly(v, maxDigits);
        onChange(d === "" ? NaN : Number(d));
      }}
    />
  );
}

export function SelectInput({
  id,
  label,
  error,
  hint,
  optional,
  className,
  value,
  onChange,
  options,
  placeholder = "Select…",
  autoComplete,
}: Common & {
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <Field id={id} label={label} error={error} hint={hint} optional={optional} className={className}>
      <select
        id={id}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        {...aria(id, error, hint)}
        className={cn(inputClass(!!error), !value && "text-muted")}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-ink">
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** Sensitive digits (SSN, account numbers) with a show/hide toggle. */
export function SecretInput({
  id,
  label,
  error,
  hint,
  className,
  value,
  onChange,
  maxDigits,
  format,
  placeholder,
}: Common & {
  value: string;
  onChange: (v: string) => void;
  maxDigits: number;
  format?: (digits: string) => string;
  placeholder?: string;
}) {
  const [shown, setShown] = useState(false);
  return (
    <Field id={id} label={label} error={error} hint={hint} className={className}>
      <div className="relative">
        <input
          id={id}
          type={shown ? "text" : "password"}
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={format ? format(value) : value}
          onChange={(e) => onChange(digitsOnly(e.target.value, maxDigits))}
          {...aria(id, error, hint)}
          className={cn(inputClass(!!error), "pr-12 font-mono tracking-wider")}
        />
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? "Hide" : "Show"}
          aria-pressed={shown}
          aria-controls={id}
          className="absolute inset-y-0 right-2 flex w-10 items-center justify-center text-muted hover:text-ink"
        >
          {shown ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
        </button>
      </div>
    </Field>
  );
}

/** Segmented radio group. The first radio carries `id` so error focus works. */
export function RadioPills<V extends string | number>({
  id,
  label,
  error,
  hint,
  className,
  value,
  onChange,
  options,
  columns,
}: Common & {
  value: V | null;
  onChange: (v: V) => void;
  options: Option<V>[];
  columns?: string;
}) {
  return (
    <fieldset className={className} aria-describedby={describedBy(id, error, hint)}>
      <legend className="mb-2 text-sm font-semibold text-ink">{label}</legend>
      <div className={cn("grid gap-2", columns ?? "grid-cols-2 sm:grid-cols-4")}>
        {options.map((o, i) => {
          const checked = value === o.value;
          return (
            <label
              key={String(o.value)}
              className={cn(
                "relative flex cursor-pointer flex-col items-center justify-center rounded-xl border px-3 py-3 text-center text-sm font-semibold transition-colors",
                "has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-pine-100",
                checked
                  ? "border-pine-900 bg-pine-900 text-white"
                  : cn("bg-white text-ink hover:border-pine-300", error ? "border-red-500" : "border-line"),
              )}
            >
              <input
                type="radio"
                id={i === 0 ? id : undefined}
                name={id}
                className="sr-only"
                checked={checked}
                onChange={() => onChange(o.value)}
              />
              {o.label}
              {o.hint && <span className={cn("mt-0.5 text-xs font-normal", checked ? "text-pine-100" : "text-muted")}>{o.hint}</span>}
            </label>
          );
        })}
      </div>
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
    </fieldset>
  );
}

export function Checkbox({
  id,
  checked,
  onChange,
  error,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-start gap-4 rounded-xl border bg-white p-4 text-sm leading-relaxed text-body transition-colors",
          error ? "border-red-500" : checked ? "border-pine-300 bg-pine-50" : "border-line hover:border-pine-300",
        )}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-5 shrink-0 accent-pine-700"
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}
