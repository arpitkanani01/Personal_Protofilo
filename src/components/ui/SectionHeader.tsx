import { cn } from "@/lib/utils";

/**
 * Numbered section opener: hairline, mono index on the left, display
 * title on the right. The quiet rhythm that carries every page.
 */
export function SectionHeader({
  index,
  kicker,
  title,
  description,
  className
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("border-t border-line pt-6", className)}>
      <div className="grid gap-6 sm:grid-cols-12 sm:gap-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint sm:col-span-3">
          {index} / {kicker}
        </p>
        <div className="sm:col-span-9">
          <h2 className="font-display text-4xl leading-[1.04] text-paper sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h2>
          {description ? (
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mist">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
