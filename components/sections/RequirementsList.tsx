import { requirements } from "@/data/content";
import { FeatureCard } from "@/components/ui";

export function RequirementsList() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {requirements.map((r, i) => (
        <FeatureCard key={r.title} {...r} index={`0${i + 1}`} />
      ))}
    </div>
  );
}
