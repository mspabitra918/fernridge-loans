import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { IconBadge, Section } from "@/components/ui";
import { PageHero } from "@/components/sections";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = pageMetadata(
  "Contact Us",
  "Questions about an application, a payment, or our products? Call, email, or send our support team a message.",
  "/contact",
);

const channels: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: "Hours", value: site.hours },
  { icon: MapPin, label: "Headquarters", value: site.address },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            We&apos;re here to <em className="text-saffron-300">help</em>
          </>
        }
        description="Questions about an application, a payment, or our products? Reach out and a member of our support team will get back to you."
      />

      <Section tone="cream">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {channels.map(({ icon, label, value, href }) => {
              const body = (
                <>
                  <IconBadge icon={icon} />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
                    <span className="mt-1 block font-semibold break-words text-ink">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      className="flex items-center gap-5 rounded-[var(--radius-xl2)] border border-line bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:border-pine-300 hover:shadow-lift"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-5 rounded-[var(--radius-xl2)] border border-line bg-white p-6 shadow-card">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="rounded-[2rem] border border-line bg-white p-7 shadow-lift sm:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Send us a message</h2>
            <p className="mt-2 text-body">We typically respond within one business day.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
