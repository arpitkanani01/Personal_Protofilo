import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  className
}: PageHeaderProps) {
  return (
    <div className={cn("pt-10 pb-12", className)}>
      {eyebrow && (
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-faint">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {eyebrow}
        </span>
      )}

      <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-6xl">
        {title}
      </h1>

      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
        {description}
      </p>
    </div>
  );
}
