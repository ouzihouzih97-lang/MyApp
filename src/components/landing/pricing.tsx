import {
  ArrowRight,
  BadgePercent,
  CalendarDays,
  Check,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { pricingContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const priceFormatter = new Intl.NumberFormat("fr-FR");

function formatPrice(amount: number) {
  return `${priceFormatter.format(amount)}\u00a0FCFA`;
}

export function Pricing() {
  const { badge, title, description, plans, note, reassurance } =
    pricingContent;

  return (
    <section
      id="tarifs"
      aria-labelledby="pricing-title"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <BadgePercent
              className="text-brand-ink"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="pricing-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          >
            {title.lead}{" "}
            <span className="text-brand-ink">
              {title.highlight}
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 items-stretch gap-x-6 gap-y-8 sm:mt-14 md:grid-cols-2 xl:max-w-none xl:grid-cols-4 xl:gap-x-5 xl:gap-y-5">
          {plans.map((plan) => (
            <div key={plan.name} className="relative flex h-full flex-col">
              {plan.badge ? (
                <Badge className="absolute -top-3.5 left-1/2 z-10 h-7 -translate-x-1/2 rounded-full bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-md shadow-primary/25">
                  {plan.badge}
                </Badge>
              ) : null}

              <Card
                className={cn(
                  "relative h-full gap-0 rounded-[1.5rem] bg-card py-0",
                  plan.highlighted
                    ? "shadow-xl shadow-growth/15 ring-2 ring-growth dark:shadow-growth/10 dark:ring-growth"
                    : "shadow-sm shadow-brand/5 ring-1 ring-border/70",
                )}
              >
                <CardHeader className="gap-1.5 px-6 pt-7 text-center sm:px-7 sm:pt-8">
                  <CardTitle
                    role="heading"
                    aria-level={3}
                    className="text-lg font-semibold tracking-tight sm:text-xl"
                  >
                    {plan.name}
                  </CardTitle>
                  <p className="text-sm leading-relaxed text-balance text-muted-foreground xl:min-h-[2.85rem]">
                    {plan.tagline}
                  </p>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col px-6 pt-5 sm:px-7">
                  <div className="text-center">
                    <p className="text-3xl font-semibold tracking-tight tabular-nums sm:text-[2rem]">
                      {formatPrice(plan.price)}
                    </p>
                    <p className="mt-1 text-xs font-medium text-muted-foreground">
                      {plan.priceNote}
                    </p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-border/60 pt-6">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-sm leading-relaxed text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-growth/10 text-success-ink dark:bg-growth/15 dark:text-growth-ink"
                        >
                          <Check className="size-3" strokeWidth={2.75} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <div className="px-6 pt-8 pb-6 sm:px-7 sm:pb-7">
                  <Button
                    variant={plan.highlighted ? "default" : "outline"}
                    size="lg"
                    nativeButton={false}
                    render={<a href={plan.cta.href} />}
                    className={cn(
                      "h-11 w-full gap-2 rounded-full text-sm font-semibold",
                      plan.highlighted &&
                        "shadow-lg shadow-primary/25 dark:shadow-primary/30",
                    )}
                  >
                    {plan.cta.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2.5 text-center sm:mt-12">
          <p className="flex items-center gap-2 text-sm font-semibold text-foreground sm:text-base">
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink dark:bg-brand-ink/15"
            >
              <CalendarDays className="size-4" />
            </span>
            {note}
          </p>
          <p className="flex max-w-3xl items-start justify-center gap-2 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-success-ink dark:text-growth-ink"
              aria-hidden="true"
            />
            {reassurance}
          </p>
        </div>
      </div>
    </section>
  );
}
