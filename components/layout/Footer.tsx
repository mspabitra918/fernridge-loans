import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerNav, site } from "@/config/site";
import { Container, Logo } from "@/components/ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-pine-950 text-pine-100/70">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo dark />
            <p className="mt-5 max-w-xs leading-relaxed">{site.tagline}</p>

            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-white">
                  <Mail className="size-4 text-saffron-300" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                  <Phone className="size-4 text-saffron-300" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-saffron-300" aria-hidden />
                {site.hours}
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-saffron-300" aria-hidden />
                {site.address}
              </li>
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">{group.title}</h2>
                <ul className="mt-5 space-y-3 text-sm">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="transition-colors hover:text-saffron-300">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-xs leading-relaxed text-pine-100/50">
          <p className="max-w-4xl">
            All loan approvals, rates, and funding times depend on individual eligibility verification, bank
            authorization, and underwriting guidelines. Loans are not available in all states.
          </p>
          <p className="mt-4">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
