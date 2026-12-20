import Link from "next/link";
import { ChartNoAxesColumnIncreasing } from "lucide-react";

import { siteNavigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  onClick?: () => void;
};

export function SiteLogo({ className, onClick }: SiteLogoProps) {
  return (
    <Link
      href={siteNavigation.brand.href}
      onClick={onClick}
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5 rounded-xl text-brand-ink outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-[0.65rem] bg-brand text-brand-foreground shadow-md shadow-brand/25 transition-shadow group-hover:shadow-brand/40"
      >
        <ChartNoAxesColumnIncreasing className="size-4" />
      </span>
      <span className="text-[0.95rem] font-semibold tracking-tight">
        {siteNavigation.brand.name}
      </span>
    </Link>
  );
}
