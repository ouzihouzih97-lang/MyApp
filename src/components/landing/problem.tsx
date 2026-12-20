import { Check, CircleCheckBig, CircleX, X } from "lucide-react";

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
    card: "border-warning/30 bg-highlight/[0.08] dark:border-warning/30 dark:bg-warning/[0.08]",
    badge:
      "border-warning/40 bg-highlight/20 text-warning-ink dark:border-warning/40 dark:bg-warning/15 dark:text-warning-ink",
    marker:
      "bg-warning/15 text-warning-ink dark:bg-warning/20 dark:text-warning-ink",
  },
  with: {
    card: "border-growth/30 bg-growth/[0.07] dark:border-growth/30 dark:bg-growth/[0.1]",
    badge:
      "border-growth/40 bg-growth/15 text-success-ink dark:border-growth/40 dark:bg-growth/20 dark:text-success-ink",
    marker: "bg-growth/15 text-growth dark:bg-growth/20 dark:text-success-ink",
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

  return (
    <Card
      className={cn(
        "h-full gap-0 rounded-3xl py-0 shadow-sm ring-0",
        tones[tone].card,
      )}
    >
      <CardHeader className="gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
        <Badge
          variant="outline"
          className={cn(
            "h-7 gap-1.5 rounded-full px-3 text-xs font-semibold",
            tones[tone].badge,
          )}
        >
          <ToneIcon aria-hidden="true" />
          {label}
        </Badge>
        <CardTitle
          role="heading"
          aria-level={3}
          className="text-xl font-semibold tracking-tight sm:text-2xl"
        >
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-6 pt-5 pb-6 sm:px-8 sm:pb-8">
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-sm leading-relaxed text-foreground/90 sm:text-[0.9375rem]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                  tones[tone].marker,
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
  const { title, description, without, with: withApp } = problemContent;

  return (
    <section
      id="fonctionnalites"
      aria-labelledby="problem-title"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="problem-title"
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

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <ProblemCard tone="without" {...without} />
          <ProblemCard tone="with" {...withApp} />
        </div>
      </div>
    </section>
  );
}
