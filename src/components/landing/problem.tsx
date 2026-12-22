import {
  ArrowRight,
  Check,
  CircleCheckBig,
  CircleX,
  ClipboardList,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { problemContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const tones = {
  without: {
    card: "border-border/70 bg-card shadow-sm ring-0",
    glow: "bg-highlight/[0.08] dark:bg-warning/[0.08]",
    icon: "bg-highlight/15 text-warning-ink ring-highlight/30 dark:bg-warning/15 dark:text-warning-ink dark:ring-warning/25",
    badge:
      "border-highlight/40 bg-highlight/10 text-warning-ink dark:border-warning/40 dark:bg-warning/10 dark:text-warning-ink",
    marker:
      "bg-warning/10 text-warning-ink dark:bg-warning/15 dark:text-warning-ink",
  },
  with: {
    card: "border-growth/40 bg-card shadow-lg shadow-growth/[0.07] ring-0",
    glow: "bg-growth/[0.08] dark:bg-growth/[0.12]",
    icon: "bg-growth/15 text-growth ring-growth/30 dark:bg-growth/20 dark:text-growth-ink dark:ring-growth/30",
    badge:
      "border-growth/40 bg-growth/10 text-success-ink dark:border-growth/40 dark:bg-growth/15 dark:text-success-ink",
    marker:
      "bg-growth/10 text-growth dark:bg-growth/15 dark:text-success-ink",
  },
} as const;

type ProblemCardProps = {
  tone: keyof typeof tones;
  label: string;
  title: string;
  items: readonly string[];
};

function ProblemCard({ tone, label, title, items }: ProblemCardProps) {
  const isPositive = tone === "with";
  const ToneIcon = isPositive ? CircleCheckBig : CircleX;
  const MarkerIcon = isPositive ? Check : X;
  const styles = tones[tone];

  return (
    <Card
      className={cn(
        "relative h-full gap-0 overflow-hidden rounded-[1.75rem] py-0",
        styles.card,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-20 -right-16 size-48 rounded-full blur-3xl",
          styles.glow,
        )}
      />

      <CardHeader className="relative gap-5 px-6 pt-6 sm:px-8 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "flex size-12 items-center justify-center rounded-2xl ring-1",
              styles.icon,
            )}
          >
            <ToneIcon className="size-6" strokeWidth={1.9} />
          </span>

          <Badge
            variant="outline"
            className={cn(
              "h-7 rounded-full px-3 text-xs font-semibold",
              styles.badge,
            )}
          >
            {label}
          </Badge>
        </div>

        <CardTitle
          role="heading"
          aria-level={3}
          className="text-xl font-semibold tracking-tight text-balance sm:text-2xl"
        >
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="relative px-6 pt-5 pb-7 sm:px-8 sm:pb-8">
        <div className="h-px bg-border/70" />

        <ul className="mt-5 space-y-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-sm leading-relaxed text-foreground/90 sm:text-[0.9375rem]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                  styles.marker,
                )}
              >
                <MarkerIcon className="size-3" strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function Problem() {
  const { badge, title, description, without, with: withApp } = problemContent;

  return (
    <section
      id="fonctionnalites"
      aria-labelledby="problem-title"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-1/3 -left-24 size-72 rounded-full bg-highlight/[0.06] blur-3xl dark:bg-highlight/[0.05]" />
        <div className="absolute -right-24 bottom-10 size-80 rounded-full bg-growth/[0.07] blur-3xl dark:bg-growth/10" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <ClipboardList
              className="text-brand-ink"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="problem-title"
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

        <div className="relative mt-12 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <ProblemCard tone="without" {...without} />
          <ProblemCard tone="with" {...withApp} />

          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 z-10 hidden size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-brand-ink shadow-sm lg:flex"
          >
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </section>
  );
}
