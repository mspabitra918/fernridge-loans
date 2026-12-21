import { cn } from "@/lib/cn";

type EyebrowProps = {
  index?: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
};

/** Small label above headings, e.g. "01 · Solutions". */
export function Eyebrow({ index, children, dark, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]",
        dark ? "text-saffron-300" : "text-pine-600",
        className,
      )}
    >
      {index && (
        <span
          className={cn(
            "rounded-full px-2 py-0.5 font-mono text-[11px] tracking-normal",
            dark ? "bg-white/10 text-saffron-300" : "bg-pine-100 text-pine-700",
          )}
        >
          {index}
        </span>
      )}
      {children}
    </p>
  );
}
