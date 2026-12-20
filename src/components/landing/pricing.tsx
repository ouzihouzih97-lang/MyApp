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
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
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

        <div className="mx-auto mt-12 grid max-w-4xl items-stretch gap-6 sm:mt-14 md:grid-cols-2 lg:gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative h-full gap-0 rounded-3xl py-0 shadow-sm",
                plan.highlighted
                  ? "bg-highlight/[0.08] shadow-lg shadow-highlight/20 ring-2 ring-highlight dark:bg-highlight/[0.06] dark:shadow-highlight/10 dark:ring-highlight/80"
                  : "bg-card ring-1 ring-foreground/10",
              )}
            >
              <CardHeader className="gap-2 px-6 pt-6 sm:px-8 sm:pt-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle
                    role="heading"
                    aria-level={3}
                    className="text-lg font-semibold tracking-tight sm:text-xl"
                  >
                    {plan.name}
                  </CardTitle>
                  {plan.badge ? (
                    <Badge className="h-6 rounded-full bg-highlight px-2.5 text-xs font-semibold text-highlight-foreground">
                      {plan.badge}
                    </Badge>
                  ) : null}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {plan.tagline}
                </p>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col px-6 pt-5 sm:px-8">
                <div>
                  <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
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
                      className="flex gap-3 text-sm leading-relaxed text-foreground/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-growth/10 text-growth dark:bg-growth/15"
                      >
                        <Check className="size-3" strokeWidth={2.5} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <div className="px-6 pt-8 pb-6 sm:px-8 sm:pb-8">
                <Button
                  variant={plan.highlighted ? "default" : "outline"}
                  size="lg"
                  nativeButton={false}
                  render={<a href={plan.cta.href} />}
                  className={cn(
                    "h-11 w-full rounded-full text-sm font-semibold",
                    plan.highlighted &&
                      "gap-2 shadow-lg shadow-primary/25 dark:shadow-primary/30",
                  )}
                >
                  {plan.cta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 text-center sm:mt-12">
          <p className="flex items-center gap-2 text-sm font-semibold text-foreground sm:text-base">
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink dark:bg-brand-ink/15"
            >
              <CalendarDays className="size-4" />
            </span>
            {note}
          </p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck
              className="size-4 shrink-0 text-growth"
              aria-hidden="true"
            />
            {reassurance}
          </p>
        </div>
      </div>
    </section>
  );
}
