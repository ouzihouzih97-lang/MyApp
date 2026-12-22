import {
  BadgePercent,
  ChartNoAxesColumnIncreasing,
  CircleHelp,
  MessageCircleQuestion,
  Rocket,
  Smartphone,
  Store,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { faqContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const faqItemStyles = {
  presentation: {
    icon: CircleHelp,
    tile: "bg-brand/10 text-brand-ink ring-brand/20 dark:bg-brand-ink/10 dark:text-brand-ink dark:ring-brand-ink/25",
  },
  public: {
    icon: Store,
    tile: "bg-growth/10 text-success-ink ring-growth/25 dark:bg-growth/15 dark:text-growth-ink dark:ring-growth/30",
  },
  competences: {
    icon: Smartphone,
    tile: "bg-info/10 text-info ring-info/25 dark:bg-info/15 dark:text-info dark:ring-info/30",
  },
  suivi: {
    icon: ChartNoAxesColumnIncreasing,
    tile: "bg-highlight/20 text-warning-ink ring-highlight/40 dark:bg-highlight/15 dark:text-highlight dark:ring-highlight/30",
  },
  prix: {
    icon: BadgePercent,
    tile: "bg-brand/10 text-brand-ink ring-brand/20 dark:bg-brand-ink/10 dark:text-brand-ink dark:ring-brand-ink/25",
  },
  demarrage: {
    icon: Rocket,
    tile: "bg-growth/10 text-success-ink ring-growth/25 dark:bg-growth/15 dark:text-growth-ink dark:ring-growth/30",
  },
} as const;

export function Faq() {
  const { badge, title, description, items } = faqContent;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative border-t border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <MessageCircleQuestion
              className="text-brand-ink"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="faq-title"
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

        <Accordion
          multiple={false}
          defaultValue={[items[0].id]}
          className="mx-auto mt-10 flex max-w-3xl flex-col gap-3 sm:mt-12"
        >
          {items.map((item) => {
            const style = faqItemStyles[item.id];
            const ItemIcon = style.icon;

            return (
              <Card
                key={item.id}
                className="gap-0 rounded-2xl bg-card py-0 shadow-sm ring-1 ring-border/70 transition-shadow hover:shadow-md hover:ring-brand/25"
              >
                <AccordionItem value={item.id} className="border-0">
                  <AccordionTrigger className="cursor-pointer items-center gap-3 rounded-2xl px-4 py-4 text-left text-[0.9375rem] leading-snug font-semibold hover:text-brand-ink hover:no-underline focus-visible:ring-inset sm:gap-4 sm:px-5 sm:py-5 sm:text-base">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 sm:size-10",
                        style.tile,
                      )}
                    >
                      <ItemIcon
                        className="size-4 sm:size-[1.125rem]"
                        strokeWidth={2}
                      />
                    </span>
                    <span className="min-w-0 flex-1">{item.question}</span>
                  </AccordionTrigger>

                  <AccordionContent className="px-4 pb-4 text-sm leading-relaxed text-muted-foreground sm:px-5 sm:pb-5 sm:text-[0.9375rem]">
                    <p>{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              </Card>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
