import Link from "next/link";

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
    <footer className="relative pb-6 sm:pb-8 lg:pb-10">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-brand text-brand-foreground shadow-xl shadow-brand/20 ring-1 ring-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]" />
            <div className="absolute -top-24 -right-20 size-72 rounded-full bg-growth/20 blur-3xl" />
            <div className="absolute -right-28 -bottom-48 size-[24rem] rotate-[-16deg] rounded-[45%] bg-growth/20 sm:size-[30rem]" />
            <div className="absolute -right-6 -bottom-56 size-[19rem] rotate-[12deg] rounded-[42%] bg-growth/15 sm:size-[24rem]" />
            <div className="absolute -bottom-28 -left-24 size-64 rounded-full bg-info/15 blur-3xl" />
          </div>

          <div className="relative px-6 pt-9 pb-6 sm:px-10 sm:pt-11 sm:pb-7 lg:px-12 lg:pt-14 lg:pb-8 xl:px-14">
            <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-x-6 xl:gap-x-10">
              <div className="max-w-xs">
                <SiteLogo inverted size="lg" />
                <p className="mt-4 text-sm leading-relaxed text-pretty text-white/75">
                  {description}
                </p>
              </div>

              <nav aria-label="Navigation du pied de page">
                <p className="text-sm font-semibold tracking-tight text-white">
                  {linksTitle}
                </p>
                <NavLinks
                  className="mt-4 flex flex-col gap-3 text-sm"
                  linkClassName="w-fit rounded-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                />
              </nav>

              <div>
                <p className="text-sm font-semibold tracking-tight text-white">
                  {legal.title}
                </p>
                <ul className="mt-4 flex flex-col gap-3 text-sm">
                  {legal.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="w-fit rounded-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-sm font-semibold tracking-tight text-white">
                  {social.title}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {social.networks.map((network) => (
                    <Badge
                      key={network}
                      variant="outline"
                      className="h-8 gap-1.5 rounded-full border-white/15 bg-white/10 px-3 text-xs font-medium text-white/90"
                    >
                      <SocialLogo network={network} />
                      {network}
                    </Badge>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/70">
                  {social.note}
                </p>
              </div>
            </div>

            <Separator className="my-8 bg-white/10 sm:my-10" />

            <div className="flex flex-col gap-2 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {siteNavigation.brand.name}. {copyright}
              </p>
              <p>{tagline}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
