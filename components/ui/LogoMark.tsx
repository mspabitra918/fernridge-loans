import { cn } from "@/lib/cn";

/** Fernridge mark: a ridge line, a rising sun and a rolling hill. */
export function LogoMark({
  dark,
  className,
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9", className)} aria-hidden>
      <rect
        width="64"
        height="64"
        rx="16"
        className={dark ? "fill-white/10" : "fill-pine-900"}
      />
      <circle cx="43" cy="19" r="5" className="fill-saffron-400" />
      <path d="M8 46 22 27l8 10 10-14 16 23Z" className="fill-pine-300" />
      <path
        d="M8 50c8-6 16-8 24-8s16 2 24 8v3H8Z"
        className="fill-saffron-400"
      />
    </svg>
  );
}
