import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description: string;
  eyebrow?: string;
  className?: string;
}

export function PageHeader({
  title,
  description,
  eyebrow,
  className
}: PageHeaderProps) {
  return (
    <div className={cn("relative pb-12 pt-8 sm:pt-14", className)}>
      {eyebrow && (
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-faint">
          {eyebrow}
        </p>
      )}

      <h1 className="max-w-3xl text-4xl font-semibold text-ink sm:text-5xl md:text-[3.5rem] md:leading-[1.05]">
        {title}
      </h1>

      <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-lg">
        {description}
      </p>
    </div>
  );
}
