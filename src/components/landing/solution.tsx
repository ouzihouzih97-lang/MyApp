import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  Check,
  ShoppingCart,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { solutionContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const stepStyles = [
  {
    icon: Store,
    panel: "bg-brand/[0.06] dark:bg-brand-ink/10",
    iconBox: "text-brand-ink ring-brand/20 dark:ring-brand-ink/25",
    badge: "bg-brand/10 text-brand-ink dark:bg-brand-ink/15",
  },
  {
    icon: ShoppingCart,
    panel: "bg-brand/[0.06] dark:bg-brand-ink/10",
    iconBox: "text-brand-ink ring-brand/20 dark:ring-brand-ink/25",
    badge: "bg-brand/10 text-brand-ink dark:bg-brand-ink/15",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    panel: "bg-brand/[0.06] dark:bg-brand-ink/10",
    iconBox: "text-brand-ink ring-brand/20 dark:ring-brand-ink/25",
    badge: "bg-brand/10 text-brand-ink dark:bg-brand-ink/15",
  },
] as const;

export function Solution() {
  const { title, description, steps, cta, reassurance } = solutionContent;

  return (
    <section
      id="comment-ca-marche"
      aria-labelledby="solution-title"
      className="relative border-t border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="solution-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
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

        <ol className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {steps.map((step, index) => {
            const { icon: StepIcon, panel, iconBox, badge } = stepStyles[index];

            return (
              <li key={step.title} className="h-full">
                <Card className="h-full gap-0 rounded-3xl py-0 shadow-sm">
                  <div
                    aria-hidden="true"
                    className={cn(
                      "flex aspect-[4/3] items-center justify-center border-b border-border/60",
                      panel,
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-16 items-center justify-center rounded-2xl bg-background/80 shadow-sm ring-1",
                        iconBox,
                      )}
                    >
                      <StepIcon className="size-8" strokeWidth={1.75} />
                    </span>
                  </div>

                  <CardHeader className="gap-2.5 px-6 pt-6">
                    <Badge
                      variant="outline"
                      className={cn(
                        "h-6 rounded-full border-transparent px-2.5 text-xs font-semibold",
                        badge,
                      )}
                    >
                      Étape {index + 1}
                    </Badge>
                    <CardTitle
                      role="heading"
                      aria-level={3}
                      className="text-lg font-semibold tracking-tight sm:text-xl"
                    >
                      {step.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="px-6 pt-2 pb-6 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ol>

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
              className="flex size-5 shrink-0 items-center justify-center rounded-full bg-growth/10 text-growth dark:bg-growth/15"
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
