import {
  ArrowRight,
  Clock,
  HandCoins,
  Heart,
  Package,
  Quote,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Wallet,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  testimonialTopicsContent,
  transparencyContent,
} from "@/content/landing";
import { cn } from "@/lib/utils";

const topicStyles = {
  sales: {
    icon: ShoppingCart,
    tile: "bg-brand/10 text-brand-ink ring-brand/20 dark:bg-brand-ink/10 dark:text-brand-ink dark:ring-brand-ink/25",
  },
  stock: {
    icon: Package,
    tile: "bg-growth/10 text-success-ink ring-growth/25 dark:bg-growth/15 dark:text-growth-ink dark:ring-growth/30",
  },
  expenses: {
    icon: Wallet,
    tile: "bg-info/10 text-info ring-info/25 dark:bg-info/15 dark:text-info dark:ring-info/30",
  },
  debts: {
    icon: HandCoins,
    tile: "bg-highlight/20 text-warning-ink ring-highlight/40 dark:bg-highlight/15 dark:text-highlight dark:ring-highlight/30",
  },
  suppliers: {
    icon: Truck,
    tile: "bg-brand/10 text-brand-ink ring-brand/20 dark:bg-brand-ink/10 dark:text-brand-ink dark:ring-brand-ink/25",
  },
  assistant: {
    icon: Sparkles,
    tile: "bg-growth/10 text-success-ink ring-growth/25 dark:bg-growth/15 dark:text-growth-ink dark:ring-growth/30",
  },
} as const;

export function TransparencyCommitment() {
  const { badge, quote, author, disclaimer } = transparencyContent;

  return (
    <section
      id="temoignage"
      aria-label="Engagement de transparence"
      className="relative pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <Card className="relative gap-0 overflow-hidden rounded-[1.75rem] bg-brand px-6 py-9 text-left text-brand-foreground shadow-xl shadow-brand/20 ring-1 ring-white/10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_78%)]" />
            <div className="absolute -right-16 -bottom-20 size-64 rounded-full bg-growth/25 blur-3xl" />
            <div className="absolute -top-16 -left-12 size-52 rounded-full bg-info/20 blur-3xl" />
            <Quote
              className="absolute -right-4 -bottom-8 size-40 rotate-180 text-white/[0.04] sm:size-52"
              strokeWidth={1.25}
            />
          </div>

          <div className="relative">
            <div className="flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-highlight ring-1 ring-white/15"
              >
                <Quote className="size-5 fill-current" />
              </span>

              <Badge
                variant="outline"
                className="h-7 gap-1.5 rounded-full border-white/20 bg-white/10 px-3 text-xs font-semibold text-white"
              >
                <ShieldCheck className="text-highlight" aria-hidden="true" />
                {badge}
              </Badge>
            </div>

            <blockquote className="mt-6 max-w-4xl">
              <p className="text-xl leading-relaxed font-medium tracking-tight text-pretty text-white sm:text-2xl lg:text-[1.75rem] lg:leading-[1.4]">
                {quote}
              </p>
            </blockquote>

            <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:mt-10 sm:gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              <div className="flex shrink-0 items-center gap-3">
                <Avatar className="size-11 shadow-md ring-2 ring-white/15">
                  <AvatarFallback className="bg-brand-foreground text-sm font-semibold text-brand">
                    {author.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {author.name}
                  </p>
                  <p className="mt-0.5 text-xs text-white/75">
                    {author.role}
                  </p>
                </div>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-pretty text-white/75 lg:text-right">
                {disclaimer}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

export function TestimonialTopics() {
  const { badge, title, description, topics, disclaimer, cta } =
    testimonialTopicsContent;

  return (
    <section
      id="temoignages"
      aria-labelledby="testimonials-title"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <Heart
              className="text-brand-ink"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="testimonials-title"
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

        <Card className="mt-12 gap-0 overflow-hidden rounded-[1.75rem] bg-card py-0 shadow-lg shadow-brand/5 ring-1 ring-border/70 sm:mt-14">
          <div className="grid gap-px bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => {
              const style = topicStyles[topic.icon];
              const TopicIcon = style.icon;

              return (
                <article
                  key={topic.title}
                  className="flex flex-col bg-card px-6 py-7 sm:px-7 sm:py-8"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-2xl ring-1",
                        style.tile,
                      )}
                    >
                      <TopicIcon className="size-6" strokeWidth={1.9} />
                    </span>

                    <Badge
                      variant="outline"
                      className="h-6 gap-1.5 rounded-full border-border/80 bg-background px-2.5 text-xs font-medium text-muted-foreground"
                    >
                      <Clock className="text-brand-ink" aria-hidden="true" />
                      Témoignage à venir
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {topic.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="flex items-center gap-3 border-t border-border/60 bg-muted/40 px-6 py-4 sm:px-7 sm:py-5">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-background text-brand-ink ring-1 ring-border/70"
            >
              <Quote className="size-4" />
            </span>
            <p className="text-sm leading-snug font-medium text-foreground">
              Retour réel à publier après le pilote.
            </p>
          </div>
        </Card>

        <div className="mt-10 flex flex-col items-center gap-4 text-center sm:mt-12">
          <p className="flex max-w-2xl items-start justify-center gap-2 text-sm leading-relaxed text-pretty text-muted-foreground">
            <ShieldCheck
              className="mt-0.5 size-4 shrink-0 text-success-ink dark:text-growth-ink"
              aria-hidden="true"
            />
            {disclaimer}
          </p>

          <Button
            size="lg"
            nativeButton={false}
            render={<a href={cta.href} />}
            className="h-12 gap-2 rounded-full px-7 text-sm font-semibold shadow-lg shadow-primary/25 dark:shadow-primary/30"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
