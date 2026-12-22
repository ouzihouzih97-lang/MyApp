import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  Check,
  Route,
  ShoppingCart,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { solutionContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const stepStyles = [
  {
    icon: Store,
    iconBox:
      "bg-brand/10 text-brand-ink ring-brand/20 dark:bg-brand-ink/10 dark:text-brand-ink dark:ring-brand-ink/25",
    badge:
      "border-brand/20 bg-brand/10 text-brand-ink dark:border-brand-ink/25 dark:bg-brand-ink/10 dark:text-brand-ink",
  },
  {
    icon: ShoppingCart,
    iconBox:
      "bg-info/10 text-info ring-info/20 dark:bg-info/15 dark:text-info dark:ring-info/30",
    badge:
      "border-info/25 bg-info/5 text-info dark:border-info/30 dark:bg-info/15 dark:text-info",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    iconBox:
      "bg-growth/10 text-success-ink ring-growth/25 dark:bg-growth/15 dark:text-success-ink dark:ring-growth/30",
    badge:
      "border-growth/30 bg-growth/10 text-success-ink dark:border-growth/40 dark:bg-growth/15 dark:text-success-ink",
  },
] as const;

export function Solution() {
  const { badge, title, description, steps, cta, reassurance } =
    solutionContent;

  return (
    <section
      id="comment-ca-marche"
      aria-labelledby="solution-title"
      className="relative overflow-hidden border-t border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <Route className="text-brand-ink" aria-hidden="true" />
            {badge}
          </Badge>

          <h2
            id="solution-title"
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

        <Card className="relative mt-12 overflow-hidden rounded-[1.75rem] bg-card py-0 shadow-lg shadow-brand/5 ring-1 ring-border/70 sm:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-20 -right-12 size-56 rounded-full bg-growth/[0.07] blur-3xl dark:bg-growth/10" />
            <div className="absolute -bottom-20 -left-12 size-56 rounded-full bg-brand/[0.06] blur-3xl dark:bg-brand-ink/10" />
          </div>

          <ol className="relative grid md:grid-cols-3">
            {steps.map((step, index) => {
              const {
                icon: StepIcon,
                iconBox,
                badge: stepBadge,
              } = stepStyles[index];

              return (
                <li
                  key={step.title}
                  className="flex flex-col border-b border-border/60 px-6 py-8 last:border-b-0 sm:px-8 sm:py-10 md:border-r md:border-b-0 md:px-6 md:py-8 md:last:border-r-0 lg:px-8 lg:py-10"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-2xl ring-1",
                        iconBox,
                      )}
                    >
                      <StepIcon className="size-6" strokeWidth={1.9} />
                    </span>

                    <Badge
                      variant="outline"
                      className={cn(
                        "h-7 shrink-0 rounded-full px-3 text-xs font-semibold",
                        stepBadge,
                      )}
                    >
                      Étape {index + 1}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-balance">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </Card>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Button
            size="lg"
            nativeButton={false}
            render={<a href={cta.href} />}
            className="h-12 gap-2 rounded-full px-7 text-sm font-semibold shadow-lg shadow-primary/25 dark:shadow-primary/30"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>

          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span
              aria-hidden="true"
              className="flex size-5 shrink-0 items-center justify-center rounded-full bg-growth/10 text-success-ink dark:bg-growth/15"
            >
              <Check className="size-3.5" strokeWidth={2.5} />
            </span>
            {reassurance}
          </p>
        </div>
      </div>
    </section>
  );
}
