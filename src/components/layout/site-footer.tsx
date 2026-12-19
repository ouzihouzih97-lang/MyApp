import { NavLinks } from "@/components/layout/nav-links";
import { SiteLogo } from "@/components/layout/site-logo";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { siteFooter, siteNavigation } from "@/content/navigation";

const socialLogos = {
  X: "/brands/x.svg",
  Instagram: "/brands/instagram.svg",
} as const;

type SocialNetwork = keyof typeof socialLogos;

function SocialLogo({ network }: { network: SocialNetwork }) {
  return (
    <span
      aria-hidden="true"
      className="size-3.5 shrink-0 bg-current"
      style={{
        maskImage: `url(${socialLogos[network]})`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskImage: `url(${socialLogos[network]})`,
        WebkitMaskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
      }}
    />
  );
}

export function SiteFooter() {
  const { description, linksTitle, legal, social, tagline, copyright } =
    siteFooter;

  return (
    <footer className="border-t border-border/60 bg-muted/20">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-12">
          <div className="max-w-sm">
            <SiteLogo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <nav aria-label="Navigation du pied de page">
              <p className="text-sm font-semibold text-foreground">
                {linksTitle}
              </p>
              <NavLinks
                className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground"
                linkClassName="transition-colors hover:text-foreground"
              />
            </nav>

            <div>
              <p className="text-sm font-semibold text-foreground">
                {legal.title}
              </p>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
                {legal.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground/80">
                {legal.note}
              </p>
            </div>
          </div>

          <div className="lg:justify-self-end">
            <p className="text-sm font-semibold text-foreground">
              {social.title}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {social.networks.map((network) => (
                <Badge
                  key={network}
                  variant="outline"
                  className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-medium text-muted-foreground"
                >
                  <SocialLogo network={network} />
                  {network}
                </Badge>
              ))}
            </div>
            <p className="mt-3 max-w-[15rem] text-xs leading-relaxed text-muted-foreground">
              {social.note}
            </p>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteNavigation.brand.name}. {copyright}
          </p>
          <p>{tagline}</p>
        </div>
      </div>
    </footer>
  );
}
