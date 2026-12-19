import { DesktopNav } from "@/components/layout/desktop-nav";
import { HeaderCta } from "@/components/layout/header-cta";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SiteLogo } from "@/components/layout/site-logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-6 lg:px-8">
        <SiteLogo />
        <DesktopNav />
        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <HeaderCta />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
