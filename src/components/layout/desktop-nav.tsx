import { NavLinks } from "@/components/layout/nav-links";

export function DesktopNav() {
  return (
    <nav aria-label="Navigation principale" className="hidden lg:block">
      <NavLinks
        className="flex items-center gap-0"
        linkClassName="inline-flex h-9 items-center rounded-full px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
      />
    </nav>
  );
}
