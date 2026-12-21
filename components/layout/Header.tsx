"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { mainNav, site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Button, Container, Logo } from "@/components/ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-paper/90 backdrop-blur-md"
          : "border-transparent bg-paper",
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-6 py-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-pine-100 text-pine-800"
                        : "text-body hover:text-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={site.trackHref}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-body hover:text-ink"
          >
            <Search className="size-4" aria-hidden />
            Track Your Loan
          </Link>
          <Button href={site.applyHref} variant="pine" size="md">
            Apply now
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line bg-paper lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-5">
            {mainNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-4 py-3 text-base font-medium",
                  pathname === link.href
                    ? "bg-pine-100 text-pine-800"
                    : "text-ink hover:bg-cream",
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={site.trackHref}
              className="rounded-xl px-4 py-3 text-base font-medium text-ink hover:bg-cream"
            >
              Track Your Loan
            </Link>
            <Button
              href={site.applyHref}
              variant="primary"
              size="lg"
              className="mt-3"
              arrow
            >
              Apply now
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
