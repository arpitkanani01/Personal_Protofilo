import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({ title, description, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-8 border-b border-[#e4e4e7] pb-4", className)}>
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-black">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-[#71717a] mt-1 font-mono">
          {description}
        </p>
      )}
    </div>
  );
}
