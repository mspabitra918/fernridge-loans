import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { IconBadge } from "./IconBadge";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: string;
  variant?: "card" | "plain" | "dark";
  className?: string;
};

export function FeatureCard({
  icon,
  title,
  description,
  index,
  variant = "card",
  className,
}: FeatureCardProps) {
  const dark = variant === "dark";
  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-[var(--radius-xl2)] p-7 transition duration-300",
        variant === "card" &&
          "border border-line bg-white shadow-card hover:-translate-y-1 hover:shadow-lift",
        variant === "dark" &&
          "border border-white/10 bg-white/[0.04] hover:bg-white/[0.07]",
        variant === "plain" && "p-0",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <IconBadge icon={icon} tone={dark ? "dark" : "pine"} />
        {index && (
          <span
            className={cn(
              "font-display text-sm italic",
              dark ? "text-white/40" : "text-muted",
            )}
          >
            {index}
          </span>
        )}
      </div>
      <h3
        className={cn(
          "mt-6 text-lg font-semibold",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-2 leading-relaxed",
          dark ? "text-pine-100/70" : "text-body",
        )}
      >
        {description}
      </p>
    </article>
  );
}
