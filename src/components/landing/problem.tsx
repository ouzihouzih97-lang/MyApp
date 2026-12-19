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
    card: "border-rose-200/70 bg-rose-50/60 dark:border-rose-500/20 dark:bg-rose-500/[0.06]",
    badge:
      "border-rose-200 bg-rose-100/70 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300",
    marker: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
  },
  with: {
    card: "border-emerald-200/70 bg-emerald-50/60 dark:border-emerald-500/20 dark:bg-emerald-500/[0.06]",
    badge:
      "border-emerald-200 bg-emerald-100/70 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
    marker: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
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
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-300">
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
