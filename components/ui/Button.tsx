import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "pine" | "outline" | "outline-light" | "link";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-saffron-400 text-ink hover:bg-saffron-300 shadow-[0_6px_20px_-8px_rgb(235_165_42/0.8)]",
  pine: "bg-pine-900 text-white hover:bg-pine-700",
  outline:
    "border border-ink/15 bg-white/60 text-ink hover:border-pine-600 hover:text-pine-700",
  "outline-light": "border border-white/25 text-white hover:bg-white/10",
  link: "px-0! text-pine-700 hover:text-pine-900 underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

type ButtonProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  arrow,
  className,
  children,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-200",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </Link>
  );
}
