import Link from "next/link";
import { ChartNoAxesColumnIncreasing } from "lucide-react";

import { siteNavigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  onClick?: () => void;
  inverted?: boolean;
  size?: "default" | "lg";
};

export function SiteLogo({
  className,
  onClick,
  inverted = false,
  size = "default",
}: SiteLogoProps) {
  const large = size === "lg";

  return (
    <Link
      href={siteNavigation.brand.href}
      onClick={onClick}
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2",
        inverted
          ? "text-white focus-visible:ring-white/60"
          : "text-brand-ink focus-visible:ring-ring/60",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex items-center justify-center rounded-[0.65rem] text-brand-foreground shadow-md transition-shadow",
          inverted
            ? "bg-growth shadow-growth/25 group-hover:shadow-growth/40"
            : "bg-brand shadow-brand/25 group-hover:shadow-brand/40",
          large ? "size-10 rounded-xl" : "size-8",
        )}
      >
        <ChartNoAxesColumnIncreasing className={large ? "size-5" : "size-4"} />
      </span>
      <span
        className={cn(
          "font-semibold tracking-tight",
          large ? "text-lg" : "text-[0.95rem]",
        )}
      >
        {siteNavigation.brand.name}
      </span>
    </Link>
  );
}
