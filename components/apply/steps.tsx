"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";
import { loanTerms } from "@/config/site";
import { formatCurrency, loanSummary } from "@/lib/loan";
import { formatPhone } from "@/components/ui";
import {
  ACCOUNT_AGES,
  ACCOUNT_TYPES,
  BALANCE_BANDS,
  EMPLOYED_STATUSES,
  EMPLOYMENT_STATUSES,
  HOUSING_STATUSES,
  INCOME_SOURCES,
  LOAN_PURPOSES,
  LOAN_TERMS,
  MONTHS,
  PAY_FREQUENCIES,
  US_STATES,
  labelOf,
} from "./options";
import { AMOUNT_STEP, MAX_AMOUNT, SLIDER_MIN, type ApplicationFormData, type FieldOf, type Section } from "./types";
import { localToday, type Errors } from "./validation";
import { Checkbox, NumberInput, RadioPills, SecretInput, SelectInput, TextInput } from "./inputs";

export type StepProps<S extends Section> = {
  data: ApplicationFormData;
  errors: Errors;
  set: <F extends FieldOf<S>>(field: F, value: ApplicationFormData[S][F]) => void;
};

const fmtSsn = (d: string) => (d.length > 5 ? `${d.slice(0, 3)}-${d.slice(3, 5)}-${d.slice(5)}` : d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d);

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-5 sm:grid-cols-2">
      <legend className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-pine-600">{title}</legend>
      {children}
    </fieldset>
  );
}

/* ---------- 1. Loan ---------- */

export function LoanStep({ data, errors, set }: StepProps<"loan">) {
  const l = data.loan;
  const fill = ((l.amount - SLIDER_MIN) / (MAX_AMOUNT - SLIDER_MIN)) * 100;
  const { monthly, totalPaid } = loanSummary(l.amount, loanTerms.apr, l.loanTerm);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="loan-amount" className="text-sm font-semibold text-ink">
            How much would you like to borrow?
          </label>
          <output htmlFor="loan-amount" className="font-display text-4xl font-medium tracking-tight text-pine-900">
            {formatCurrency(l.amount, true)}
          </output>
        </div>
        <input
          id="loan-amount"
          type="range"
          min={SLIDER_MIN}
          max={MAX_AMOUNT}
          step={AMOUNT_STEP}
          value={l.amount}
          onChange={(e) => set("amount", Number(e.target.value))}
          aria-invalid={errors.amount ? true : undefined}
          className="range mt-5"
          style={{ "--fill": `${fill}%` } as React.CSSProperties}
        />
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{formatCurrency(SLIDER_MIN, true)}</span>
          <span>{formatCurrency(MAX_AMOUNT, true)}</span>
        </div>
        {errors.amount && <p className="mt-2 text-sm text-red-700">{errors.amount}</p>}
      </div>

      <RadioPills
        id="loan-loanTerm"
        label="Repayment term"
        value={l.loanTerm}
        onChange={(v) => set("loanTerm", v)}
        options={LOAN_TERMS}
        error={errors.loanTerm}
      />

      <div className="grid gap-4 rounded-2xl bg-pine-950 p-5 text-white sm:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-pine-200">Est. monthly</p>
          <p className="mt-1 font-display text-3xl font-medium">{formatCurrency(monthly)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-pine-200">Fixed APR</p>
          <p className="mt-1 font-display text-3xl font-medium">{loanTerms.apr}%</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-pine-200">Total repaid</p>
          <p className="mt-1 font-display text-3xl font-medium">{formatCurrency(totalPaid, true)}</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <SelectInput
          id="loan-purpose"
          label="What's the loan for?"
          value={l.purpose}
          onChange={(v) => set("purpose", v)}
          options={LOAN_PURPOSES}
          error={errors.purpose}
          className={l.purpose === "other" ? "" : "sm:col-span-2"}
        />
        {l.purpose === "other" && (
          <TextInput
            id="loan-otherPurpose"
            label="Describe the purpose"
            value={l.otherPurpose}
            onChange={(v) => set("otherPurpose", v)}
            maxLength={120}
            error={errors.otherPurpose}
          />
        )}
      </div>
    </div>
  );
}

/* ---------- 2. Personal ---------- */

export function PersonalStep({ data, errors, set }: StepProps<"personal">) {
  const p = data.personal;
  return (
    <div className="space-y-10">
      <Group title="Contact">
        <TextInput id="personal-firstName" label="First name" autoComplete="given-name" value={p.firstName} onChange={(v) => set("firstName", v)} error={errors.firstName} />
        <TextInput id="personal-lastName" label="Last name" autoComplete="family-name" value={p.lastName} onChange={(v) => set("lastName", v)} error={errors.lastName} />
        <TextInput id="personal-email" label="Email" type="email" autoComplete="email" value={p.email} onChange={(v) => set("email", v.trim())} error={errors.email} hint="We'll send your application ID here." />
        <TextInput
          id="personal-phone"
          label="Mobile phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="(555) 555-5555"
          value={formatPhone(p.phone)}
          onChange={(v) => set("phone", v.replace(/\D/g, "").slice(0, 10))}
          error={errors.phone}
        />
      </Group>

      <Group title="Identity">
        <fieldset className="sm:col-span-2" aria-describedby={errors.dob ? "personal-dob-error" : undefined}>
          <legend className="mb-2 text-sm font-semibold text-ink">Date of birth</legend>
          <div className="grid grid-cols-[1.6fr_1fr_1.2fr] gap-3">
            <select
              id="personal-dob"
              aria-label="Month"
              autoComplete="bday-month"
              value={p.dobMonth}
              onChange={(e) => set("dobMonth", e.target.value)}
              aria-invalid={errors.dob ? true : undefined}
              className={`block w-full rounded-xl border bg-white px-4 py-3 text-base ${errors.dob ? "border-red-500" : "border-line"} ${p.dobMonth ? "text-ink" : "text-muted"} focus:border-pine-600 focus:outline-none focus:ring-4 focus:ring-pine-100`}
            >
              <option value="" disabled>
                Month
              </option>
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value} className="text-ink">
                  {m.label}
                </option>
              ))}
            </select>
            <input
              aria-label="Day"
              inputMode="numeric"
              autoComplete="bday-day"
              placeholder="DD"
              value={p.dobDay}
              onChange={(e) => set("dobDay", e.target.value.replace(/\D/g, "").slice(0, 2))}
              aria-invalid={errors.dob ? true : undefined}
              className={`block w-full rounded-xl border bg-white px-4 py-3 text-base ${errors.dob ? "border-red-500" : "border-line"} focus:border-pine-600 focus:outline-none focus:ring-4 focus:ring-pine-100`}
            />
            <input
              aria-label="Year"
              inputMode="numeric"
              autoComplete="bday-year"
              placeholder="YYYY"
              value={p.dobYear}
              onChange={(e) => set("dobYear", e.target.value.replace(/\D/g, "").slice(0, 4))}
              aria-invalid={errors.dob ? true : undefined}
              className={`block w-full rounded-xl border bg-white px-4 py-3 text-base ${errors.dob ? "border-red-500" : "border-line"} focus:border-pine-600 focus:outline-none focus:ring-4 focus:ring-pine-100`}
            />
          </div>
          {errors.dob && (
            <p id="personal-dob-error" className="mt-2 text-sm text-red-700">
              {errors.dob}
            </p>
          )}
        </fieldset>

        <SecretInput
          id="personal-ssn"
          label="Social Security number"
          value={p.ssn}
          onChange={(v) => set("ssn", v)}
          maxDigits={9}
          format={fmtSsn}
          placeholder="XXX-XX-XXXX"
          error={errors.ssn}
          hint="Used to verify your identity. Checking your rate won't affect your credit score."
          className="sm:col-span-2"
        />
        <TextInput id="personal-dlNumber" label="Driver's license or state ID #" autoComplete="off" value={p.dlNumber} onChange={(v) => set("dlNumber", v.toUpperCase().slice(0, 20))} error={errors.dlNumber} />
        <SelectInput id="personal-dlState" label="Issuing state" value={p.dlState} onChange={(v) => set("dlState", v)} options={US_STATES} error={errors.dlState} />
      </Group>

      <Group title="Home address">
        <TextInput id="personal-streetAddress" label="Street address" autoComplete="address-line1" value={p.streetAddress} onChange={(v) => set("streetAddress", v)} error={errors.streetAddress} className="sm:col-span-2" />
        <TextInput id="personal-addressLine2" label="Apt, suite, unit" optional autoComplete="address-line2" value={p.addressLine2} onChange={(v) => set("addressLine2", v)} className="sm:col-span-2" />
        <TextInput id="personal-city" label="City" autoComplete="address-level2" value={p.city} onChange={(v) => set("city", v)} error={errors.city} />
        <div className="grid grid-cols-2 gap-4">
          <SelectInput id="personal-state" label="State" autoComplete="address-level1" value={p.state} onChange={(v) => set("state", v)} options={US_STATES} placeholder="State" error={errors.state} />
          <TextInput id="personal-zip" label="ZIP" inputMode="numeric" autoComplete="postal-code" value={p.zip} onChange={(v) => set("zip", v.replace(/\D/g, "").slice(0, 5))} error={errors.zip} />
        </div>
        <NumberInput id="personal-yearsAtAddress" label="Years at this address" maxDigits={2} value={p.yearsAtAddress} onChange={(v) => set("yearsAtAddress", v)} error={errors.yearsAtAddress} />
        <SelectInput id="personal-housingStatus" label="Housing status" value={p.housingStatus} onChange={(v) => set("housingStatus", v)} options={HOUSING_STATUSES} error={errors.housingStatus} />
        <NumberInput
          id="personal-monthlyHousingCost"
          label="Monthly rent or mortgage"
          prefix="$"
          maxDigits={6}
          value={p.monthlyHousingCost}
          onChange={(v) => set("monthlyHousingCost", v)}
          error={errors.monthlyHousingCost}
          hint="Enter 0 if you don't pay rent or a mortgage."
          className="sm:col-span-2"
        />
      </Group>
    </div>
  );
}

/* ---------- 3. Employment & income ---------- */

export function EmploymentStep({ data, errors, set }: StepProps<"employment">) {
  const em = data.employment;
  const employed = EMPLOYED_STATUSES.includes(em.employmentStatus);
  const selfEmployed = em.employmentStatus === "self_employed";

  return (
    <div className="space-y-10">
      <Group title="Employment">
        <SelectInput
          id="employment-employmentStatus"
          label="Employment status"
          value={em.employmentStatus}
          onChange={(v) => set("employmentStatus", v)}
          options={EMPLOYMENT_STATUSES}
          error={errors.employmentStatus}
          className="sm:col-span-2"
        />
        {employed && (
          <>
            <TextInput id="employment-employerName" label={selfEmployed ? "Business name" : "Employer name"} autoComplete="organization" value={em.employerName} onChange={(v) => set("employerName", v)} error={errors.employerName} />
            <TextInput id="employment-jobTitle" label="Job title" autoComplete="organization-title" value={em.jobTitle} onChange={(v) => set("jobTitle", v)} error={errors.jobTitle} />
            <NumberInput id="employment-employmentLengthMo" label="Months in this job" maxDigits={3} value={em.employmentLengthMo} onChange={(v) => set("employmentLengthMo", v)} error={errors.employmentLengthMo} hint="For example, 2 years = 24." />
            <TextInput
              id="employment-employerPhone"
              label={selfEmployed ? "Business phone" : "Employer phone"}
              type="tel"
              inputMode="numeric"
              placeholder="(555) 555-5555"
              value={formatPhone(em.employerPhone)}
              onChange={(v) => set("employerPhone", v.replace(/\D/g, "").slice(0, 10))}
              error={errors.employerPhone}
            />
          </>
        )}
      </Group>

      <Group title="Income">
        <TextInput
          id="employment-netMonthlyIncome"
          label="Monthly take-home pay"
          prefix="$"
          inputMode="numeric"
          value={em.netMonthlyIncome}
          onChange={(v) => set("netMonthlyIncome", v.replace(/\D/g, "").slice(0, 7))}
          error={errors.netMonthlyIncome}
          hint="After taxes and deductions."
        />
        <SelectInput id="employment-incomeSource" label="Main income source" value={em.incomeSource} onChange={(v) => set("incomeSource", v)} options={INCOME_SOURCES} error={errors.incomeSource} />
        <SelectInput id="employment-payFrequency" label="How often are you paid?" value={em.payFrequency} onChange={(v) => set("payFrequency", v)} options={PAY_FREQUENCIES} error={errors.payFrequency} />
        <TextInput id="employment-nextPayDate" label="Next pay date" type="date" min={localToday()} value={em.nextPayDate} onChange={(v) => set("nextPayDate", v)} error={errors.nextPayDate} />
      </Group>
    </div>
  );
}

/* ---------- 4. Banking ---------- */

export function BankingStep({ data, errors, set }: StepProps<"banking">) {
  const b = data.banking;
  return (
    <div className="space-y-10">
      <Group title="Deposit account">
        <TextInput id="banking-bankName" label="Bank name" autoComplete="off" value={b.bankName} onChange={(v) => set("bankName", v)} error={errors.bankName} />
        <RadioPills id="banking-accountType" label="Account type" value={b.accountType} onChange={(v) => set("accountType", v)} options={ACCOUNT_TYPES} columns="grid-cols-2" error={errors.accountType} />
        <TextInput
          id="banking-routingNumber"
          label="Routing number"
          inputMode="numeric"
          autoComplete="off"
          placeholder="9 digits"
          value={b.routingNumber}
          onChange={(v) => set("routingNumber", v.replace(/\D/g, "").slice(0, 9))}
          error={errors.routingNumber}
          hint="The first 9-digit number at the bottom of a check."
          className="font-mono sm:col-span-2"
        />
        <SecretInput id="banking-accountNumber" label="Account number" value={b.accountNumber} onChange={(v) => set("accountNumber", v)} maxDigits={17} error={errors.accountNumber} />
        <SecretInput id="banking-confirmAccountNumber" label="Confirm account number" value={b.confirmAccountNumber} onChange={(v) => set("confirmAccountNumber", v)} maxDigits={17} error={errors.confirmAccountNumber} />
      </Group>

      <Group title="Account details">
        <SelectInput id="banking-accountAge" label="How long have you had this account?" value={b.accountAge} onChange={(v) => set("accountAge", v)} options={ACCOUNT_AGES} error={errors.accountAge} />
        <SelectInput id="banking-currentBalanceBand" label="Approximate current balance" value={b.currentBalanceBand} onChange={(v) => set("currentBalanceBand", v)} options={BALANCE_BANDS} error={errors.currentBalanceBand} />
        <RadioPills
          id="banking-directDeposit"
          label="Is your income direct-deposited into this account?"
          value={b.directDeposit === null ? null : b.directDeposit ? "yes" : "no"}
          onChange={(v) => set("directDeposit", v === "yes")}
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          columns="grid-cols-2"
          error={errors.directDeposit}
          className="sm:col-span-2"
        />
      </Group>
    </div>
  );
}

/* ---------- 5. Review & consent ---------- */

function Summary({ title, onEdit, rows }: { title: string; onEdit: () => void; rows: [string, string][] }) {
  return (
    <div className="rounded-2xl border border-line bg-paper/60 p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-ink">{title}</h3>
        <button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 text-sm font-semibold text-pine-700 hover:underline">
          <Pencil className="size-3.5" aria-hidden /> Edit<span className="sr-only"> {title}</span>
        </button>
      </div>
      <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 border-b border-line/70 py-1.5 sm:block sm:border-0 sm:py-0">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-medium break-words text-ink sm:text-left">{v || "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ConsentStep({ data, errors, set, goTo }: StepProps<"consent"> & { goTo: (s: Section) => void }) {
  const { loan, personal: p, employment: em, banking: b, consent: c } = data;
  const mask = (s: string) => (s ? `•••• ${s.slice(-4)}` : "");
  const purpose = loan.purpose === "other" ? loan.otherPurpose : labelOf(LOAN_PURPOSES, loan.purpose);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Summary
          title="Loan"
          onEdit={() => goTo("loan")}
          rows={[
            ["Amount", formatCurrency(loan.amount, true)],
            ["Term", labelOf(LOAN_TERMS, loan.loanTerm)],
            ["Purpose", purpose],
            ["Est. monthly", formatCurrency(loanSummary(loan.amount, loanTerms.apr, loan.loanTerm).monthly)],
          ]}
        />
        <Summary
          title="About you"
          onEdit={() => goTo("personal")}
          rows={[
            ["Name", `${p.firstName} ${p.lastName}`],
            ["Email", p.email],
            ["Phone", formatPhone(p.phone)],
            ["SSN", p.ssn ? `•••-••-${p.ssn.slice(-4)}` : ""],
            ["Address", [p.streetAddress, p.addressLine2, `${p.city}, ${p.state} ${p.zip}`].filter(Boolean).join(", ")],
            ["Housing", labelOf(HOUSING_STATUSES, p.housingStatus)],
          ]}
        />
        <Summary
          title="Employment & income"
          onEdit={() => goTo("employment")}
          rows={[
            ["Status", labelOf(EMPLOYMENT_STATUSES, em.employmentStatus)],
            ...(EMPLOYED_STATUSES.includes(em.employmentStatus) ? ([["Employer", em.employerName]] as [string, string][]) : []),
            ["Take-home pay", em.netMonthlyIncome ? `${formatCurrency(Number(em.netMonthlyIncome), true)}/mo` : ""],
            ["Paid", labelOf(PAY_FREQUENCIES, em.payFrequency)],
          ]}
        />
        <Summary
          title="Banking"
          onEdit={() => goTo("banking")}
          rows={[
            ["Bank", b.bankName],
            ["Account", `${labelOf(ACCOUNT_TYPES, b.accountType)} ${mask(b.accountNumber)}`],
            ["Routing", b.routingNumber],
            ["Direct deposit", b.directDeposit === null ? "" : b.directDeposit ? "Yes" : "No"],
          ]}
        />
      </div>

      <fieldset className="space-y-3">
        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-pine-600">Agreements</legend>
        <Checkbox id="consent-esign" checked={c.esign} onChange={(v) => set("esign", v)} error={errors.esign}>
          I agree to the{" "}
          <Link href="/legal/e-sign-consent" target="_blank" className="font-semibold text-pine-700 underline">
            E-Sign Consent
          </Link>{" "}
          and to receive disclosures and sign documents electronically.
        </Checkbox>
        <Checkbox id="consent-privacy" checked={c.privacy} onChange={(v) => set("privacy", v)} error={errors.privacy}>
          I have read and agree to the{" "}
          <Link href="/legal/privacy-policy" target="_blank" className="font-semibold text-pine-700 underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/legal/terms-of-service" target="_blank" className="font-semibold text-pine-700 underline">
            Terms of Service
          </Link>
          .
        </Checkbox>
        <Checkbox id="consent-creditPull" checked={c.creditPull} onChange={(v) => set("creditPull", v)} error={errors.creditPull}>
          I authorize a soft credit inquiry to check my eligibility, which won&apos;t affect my credit score. A hard
          inquiry happens only if I accept an offer.
        </Checkbox>
        <Checkbox id="consent-tcpa" checked={c.tcpa} onChange={(v) => set("tcpa", v)}>
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">Optional · </span>I agree to
          receive calls and texts, including automated messages, about my application at the number I provided.
          Consent isn&apos;t required to get a loan. Message and data rates may apply.
        </Checkbox>
      </fieldset>
    </div>
  );
}
