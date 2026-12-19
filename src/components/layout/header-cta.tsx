import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteNavigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

type HeaderCtaProps = {
  className?: string;
  onClick?: () => void;
};

export function HeaderCta({ className, onClick }: HeaderCtaProps) {
  return (
    <Button
      size="lg"
      nativeButton={false}
      render={<a href={siteNavigation.cta.href} onClick={onClick} />}
      className={cn(
        "h-9 gap-1.5 rounded-full px-4 text-sm shadow-sm shadow-indigo-950/10",
        className,
      )}
    >
      {siteNavigation.cta.label}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Button>
  );
}
