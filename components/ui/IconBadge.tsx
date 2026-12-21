import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type IconBadgeProps = {
  icon: LucideIcon;
  tone?: "pine" | "saffron" | "dark";
  className?: string;
};

const tones = {
  pine: "bg-pine-100 text-pine-700",
  saffron: "bg-saffron-100 text-saffron-600",
  dark: "bg-white/10 text-saffron-300 ring-1 ring-white/10",
};

export function IconBadge({
  icon: Icon,
  tone = "pine",
  className,
}: IconBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex size-12 items-center justify-center rounded-2xl",
        tones[tone],
        className,
      )}
    >
      <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden />
    </span>
  );
}
