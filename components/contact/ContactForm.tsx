"use client";

import { useRef, useState } from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { contactTopics } from "@/data/content";
import { MESSAGE_MAX, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { Field, SubmitButton, describedBy, digitsOnly, formatPhone, inputClass } from "@/components/ui";

const empty: ContactInput = { name: "", email: "", phone: "", topic: contactTopics[0], message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof ContactInput>(k: K, v: ContactInput[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.status === 422) {
        setErrors((await res.json()).errors ?? {});
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start rounded-2xl bg-pine-50 p-8">
        <CheckCircle2 className="size-10 text-pine-600" aria-hidden />
        <h3 className="mt-5 font-display text-3xl font-medium">Message sent</h3>
        <p className="mt-3 leading-relaxed text-body">
          Thanks, {values.name.split(" ")[0]}. We&apos;ll reply to <strong className="text-ink">{values.email}</strong>{" "}
          within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(empty);
            setStatus("idle");
          }}
          className="mt-6 text-sm font-semibold text-pine-700 underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldProps = (k: keyof ContactInput, hint?: string) => ({
    id: `contact-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": describedBy(`contact-${k}`, errors[k], hint),
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
      <Field id="contact-name" label="Full name" error={errors.name} className="sm:col-span-2">
        <input
          {...fieldProps("name")}
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          className={inputClass(!!errors.name)}
        />
      </Field>

      <Field id="contact-email" label="Email" error={errors.email}>
        <input
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          className={inputClass(!!errors.email)}
        />
      </Field>

      <Field id="contact-phone" label="Phone" optional error={errors.phone}>
        <input
          {...fieldProps("phone")}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="(555) 555-5555"
          value={formatPhone(values.phone)}
          onChange={(e) => set("phone", digitsOnly(e.target.value, 10))}
          className={inputClass(!!errors.phone)}
        />
      </Field>

      <Field id="contact-topic" label="Topic" error={errors.topic} className="sm:col-span-2">
        <select
          {...fieldProps("topic")}
          value={values.topic}
          onChange={(e) => set("topic", e.target.value)}
          className={inputClass(!!errors.topic)}
        >
          {contactTopics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field
        id="contact-message"
        label="Message"
        error={errors.message}
        hint={`${values.message.length}/${MESSAGE_MAX}`}
        className="sm:col-span-2"
      >
        <textarea
          {...fieldProps("message", "hint")}
          rows={6}
          maxLength={MESSAGE_MAX}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          className={inputClass(!!errors.message)}
        />
      </Field>

      <p className="flex items-start gap-3 rounded-xl bg-saffron-100 px-4 py-3 text-sm leading-relaxed text-ink/80 sm:col-span-2">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-saffron-600" aria-hidden />
        Please don&apos;t include sensitive information such as your Social Security number or bank account
        details.
      </p>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700 sm:col-span-2">
          Something went wrong sending your message. Please try again, or call us.
        </p>
      )}

      <div className="sm:col-span-2">
        <SubmitButton pending={status === "sending"}>Send message</SubmitButton>
      </div>
    </form>
  );
}
