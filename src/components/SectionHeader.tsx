import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  title,
  description,
  eyebrow,
  align = "left",
  className
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-faint",
            align === "center" && "mx-auto"
          )}
        >
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-[17px] leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
