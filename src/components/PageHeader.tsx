import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description: string;
  className?: string;
}

export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <div className={cn("border-b border-[#e4e4e7] pt-8 pb-10", className)}>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black mb-3">
        {title}
      </h1>
      <p className="text-sm sm:text-base text-[#71717a] font-mono max-w-2xl">
        {description}
      </p>
    </div>
  );
}
