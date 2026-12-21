import { cn } from "@/lib/cn";

type Stat = { value: string; label: string };

export function StatGrid({
  stats,
  className,
}: {
  stats: Stat[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-white shadow-card lg:grid-cols-4",
        className,
      )}
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={cn(
            "flex flex-col-reverse gap-1 p-6 sm:p-8",
            i % 2 === 1 && "border-l border-line",
            i >= 2 && "border-t border-line lg:border-t-0",
            i === 2 && "lg:border-l",
          )}
        >
          <dt className="text-sm text-muted">{s.label}</dt>
          <dd className="font-display text-3xl font-medium tracking-tight text-pine-900 sm:text-4xl">
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
