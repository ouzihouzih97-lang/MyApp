import {
  ArrowRight,
  ChartColumn,
  Check,
  Package,
  ShoppingCart,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const moduleStyles = {
  Ventes: {
    icon: ShoppingCart,
    tile: "bg-growth/10",
  },
  Stocks: {
    icon: Package,
    tile: "bg-info/10",
  },
  Dépenses: {
    icon: Wallet,
    tile: "bg-highlight/20",
  },
  Clients: {
    icon: Users,
    tile: "bg-brand/10",
  },
} as const;

type ModuleLabel = keyof typeof moduleStyles;

const modulePositions = {
  Ventes: "lg:top-3 lg:left-3 xl:top-5 xl:left-5",
  Stocks: "lg:top-3 lg:right-3 xl:top-5 xl:right-5",
  Dépenses: "lg:bottom-3 lg:left-3 xl:bottom-5 xl:left-5",
  Clients: "lg:bottom-3 lg:right-3 xl:bottom-5 xl:right-5",
} as const;

const moduleAnimations = {
  Ventes: "hero-float",
  Stocks: "hero-float-slow",
  Dépenses: "hero-float-slow",
  Clients: "hero-float",
} as const;

const benefitStyles = [
  {
    icon: Zap,
    tile: "bg-growth/10 dark:bg-growth/15",
    iconColor: "text-growth dark:text-growth-ink",
  },
  {
    icon: Package,
    tile: "bg-info/10 dark:bg-info/15",
    iconColor: "text-info",
  },
  {
    icon: ChartColumn,
    tile: "bg-highlight/15 dark:bg-highlight/10",
    iconColor: "text-warning-ink dark:text-highlight",
  },
] as const;

function HeroVisual({ labels }: { labels: readonly ModuleLabel[] }) {
  return (
    <div className="hero-rise-delayed relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-growth/10 blur-2xl dark:bg-growth/15"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] bg-brand p-6 shadow-2xl shadow-brand/25 sm:p-8 lg:aspect-[5/4] lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
          <div className="absolute -right-16 -bottom-20 size-56 rounded-full bg-growth/25 blur-3xl" />
          <div className="absolute -top-16 -left-16 size-48 rounded-full bg-info/20 blur-3xl" />
        </div>

        <div className="relative flex flex-col items-center text-center lg:absolute lg:inset-0 lg:justify-center lg:p-10">
          <span
            aria-hidden="true"
            className="flex size-20 items-center justify-center rounded-[1.5rem] bg-growth text-3xl font-semibold tracking-tight text-white shadow-lg shadow-growth/30 ring-1 ring-white/20 sm:size-24 sm:text-4xl lg:size-20 lg:text-3xl xl:size-24 xl:text-4xl"
          >
            MA
          </span>
          <p className="mt-5 text-xl font-semibold tracking-tight text-brand-foreground">
            MyApp
          </p>
          <p className="mt-1 text-sm text-white/75">
            Assistant de gestion commerciale
          </p>
        </div>

        <ul className="relative mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 lg:contents">
          {labels.map((label) => {
            const { icon: ModuleIcon, tile } = moduleStyles[label];

            return (
              <li
                key={label}
                className={cn(
                  "flex items-center gap-2.5 rounded-2xl bg-brand-foreground px-3 py-2.5 text-left shadow-lg shadow-brand/20 ring-1 ring-brand/10 lg:absolute lg:w-36 xl:w-40",
                  modulePositions[label],
                  moduleAnimations[label],
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-xl text-brand",
                    tile,
                  )}
                >
                  <ModuleIcon className="size-4" />
                </span>
                <span className="text-xs font-semibold text-brand">
                  {label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function Hero() {
  const { title, description, benefits, cta, proof } = heroContent;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden py-6 sm:py-8 lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 left-1/4 size-72 rounded-full bg-growth/10 blur-3xl dark:bg-growth/10" />
        <div className="absolute top-1/2 -right-24 size-80 rounded-full bg-brand/10 blur-3xl dark:bg-brand/30" />
        <div className="absolute -bottom-32 -left-24 size-72 rounded-full bg-highlight/15 blur-3xl dark:bg-highlight/10" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-xl shadow-brand/5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-24 -right-16 size-72 rounded-full bg-growth/10 blur-3xl dark:bg-growth/10" />
            <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-brand/10 blur-3xl dark:bg-brand/20" />
          </div>

          <div className="relative grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:px-12 lg:py-16 xl:gap-12 xl:px-14">
            <div className="hero-rise">
              <h1
                id="hero-title"
                className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-brand-ink sm:text-5xl lg:text-[2.5rem] xl:text-5xl"
              >
                {title.lead}
                <span className="mt-1 block text-growth dark:text-growth-ink">
                  {title.highlight}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
                {description}
              </p>

              <ul className="mt-7 grid gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1 lg:gap-3 xl:grid-cols-3 xl:gap-3">
                {benefits.map((benefit, index) => {
                  const style = benefitStyles[index] ?? benefitStyles[0];
                  const BenefitIcon = style.icon;

                  return (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm leading-snug font-medium text-foreground sm:flex-col sm:gap-2 lg:flex-row lg:items-center lg:gap-2.5 xl:flex-col xl:items-start xl:gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-lg",
                          style.tile,
                        )}
                      >
                        <BenefitIcon
                          className={cn("size-4", style.iconColor)}
                          strokeWidth={2.25}
                        />
                      </span>
                      <span className="pt-0.5 sm:pt-0">{benefit}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
                <Button
                  size="lg"
                  nativeButton={false}
                  render={<a href={cta.href} />}
                  className="h-12 shrink-0 gap-2 rounded-full px-7 text-sm font-semibold shadow-lg shadow-primary/25 dark:shadow-primary/30"
                >
                  {cta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>

                <p className="flex max-w-xs items-start gap-2 text-sm leading-snug text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink dark:bg-brand-ink/15"
                  >
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  {proof.message}
                </p>
              </div>
            </div>

            <HeroVisual labels={proof.labels} />
          </div>
        </div>
      </div>
    </section>
  );
}
