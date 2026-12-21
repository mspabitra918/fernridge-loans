import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

export function Logo({
  dark,
  className,
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label={`${site.name} home`}
    >
      <LogoMark dark={dark} />
      <span
        className={cn(
          "font-display text-xl font-semibold tracking-tight",
          dark ? "text-white" : "text-ink",
        )}
      >
        {site.shortName}
        <span className={dark ? "text-saffron-300" : "text-pine-600"}>
          {" "}
          Loans
        </span>
      </span>
    </Link>
  );
}
