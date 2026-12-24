import { cn } from "@/lib/utils";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <img
        src="/images/logo-swetlan.jpg"
        alt="Swetlan Aesthetics — by Dr. Swetlan aesthetic centre"
        className={cn(
          "rounded-full object-cover ring-1 ring-sage-border shrink-0",
          compact ? "w-8 h-8" : "w-10 h-10"
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif tracking-[0.14em] text-ink uppercase font-medium",
            compact ? "text-[14px]" : "text-[16px] sm:text-[17px]"
          )}
        >
          Swetlan
        </span>
        <span
          className={cn(
            "text-muted tracking-[0.18em] uppercase mt-1",
            compact ? "text-[8px]" : "text-[8.5px]"
          )}
        >
          Aesthetics
        </span>
      </span>
    </span>
  );
}
