import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  icon: Icon,
  title,
  subtitle,
  description,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <article className="group h-full rounded-2xl border border-border bg-card/70 p-7 backdrop-blur-sm transition-colors hover:border-primary/50">
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent text-primary-glow">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mt-1 text-sm font-medium text-primary-glow">{subtitle}</p>
      <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>
    </article>
  );
}
