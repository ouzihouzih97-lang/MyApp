import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  CircleCheckBig,
  CirclePlay,
  ListChecks,
  Star,
  TrendingUp,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { heroContent } from "@/content/landing";
import { cn } from "@/lib/utils";

const revenueData = [
  { month: "Jan", value: 32 },
  { month: "Fév", value: 40 },
  { month: "Mar", value: 36 },
  { month: "Avr", value: 48 },
  { month: "Mai", value: 44 },
  { month: "Juin", value: 56 },
  { month: "Juil", value: 52 },
  { month: "Aoû", value: 64 },
  { month: "Sep", value: 60 },
  { month: "Oct", value: 72 },
  { month: "Nov", value: 68 },
  { month: "Déc", value: 90, current: true },
] as const;

export function Hero() {
  const { badge, title, description, primaryCta, secondaryCta, proof } =
    heroContent;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden"
    >
      {/* Décor de fond */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-56 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
        <div className="absolute top-1/3 -right-32 size-96 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 size-80 rounded-full bg-sky-400/10 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:py-28 xl:gap-16">
        {/* Colonne texte */}
        <div className="hero-rise min-w-0">
          <Badge
            variant="outline"
            className="h-7 gap-2 rounded-full border-border/80 bg-background/60 px-3 text-[0.8125rem] font-medium text-muted-foreground shadow-sm backdrop-blur"
          >
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-indigo-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-indigo-500" />
            </span>
            <span className="font-semibold text-foreground">{badge.label}</span>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <span>{badge.message}</span>
          </Badge>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.08] lg:text-[3.4rem] lg:leading-[1.05] xl:text-6xl xl:leading-[1.05]"
          >
            {title.lead}{" "}
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-300">
              {title.highlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              nativeButton={false}
              render={<a href={primaryCta.href} />}
              className="h-11 gap-2 rounded-full px-5 text-sm shadow-lg shadow-indigo-600/20 dark:shadow-indigo-950/40"
            >
              {primaryCta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<a href={secondaryCta.href} />}
              className="h-11 gap-2 rounded-full border-border/80 bg-background/60 px-5 text-sm shadow-sm backdrop-blur hover:bg-muted/70"
            >
              <CirclePlay className="size-4" aria-hidden="true" />
              {secondaryCta.label}
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
            <AvatarGroup aria-hidden="true">
              {proof.avatars.map((avatar) => (
                <Avatar key={avatar.initials} className="size-9">
                  <AvatarFallback
                    className={cn(
                      "text-xs font-semibold",
                      avatar.className,
                    )}
                  >
                    {avatar.initials}
                  </AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>

            <div>
              <div
                role="img"
                aria-label={`Note moyenne de ${proof.rating}`}
                className="flex items-center gap-1"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 text-xs font-semibold text-foreground">
                  {proof.rating}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Rejoint par{" "}
                <span className="font-medium text-foreground">
                  {proof.teams}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Colonne visuelle */}
        <div className="hero-rise-delayed relative mx-auto w-full min-w-0 max-w-lg lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-10"
          >
            <div className="absolute inset-0 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20" />
            <div className="absolute inset-2 translate-x-4 translate-y-4 rounded-[2rem] border border-foreground/5 bg-foreground/[0.02]" />
          </div>

          <div aria-hidden="true" className="relative">
            <Card className="relative z-10 gap-0 rounded-2xl bg-card/80 py-0 shadow-2xl shadow-indigo-950/10 ring-1 ring-foreground/10 backdrop-blur-xl dark:shadow-black/40">
              <CardHeader className="flex flex-row items-center gap-3 border-b border-border/70 px-5 py-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/25">
                  <ChartNoAxesColumnIncreasing className="size-[18px]" />
                </span>
                <div className="min-w-0">
                  <CardTitle className="truncate text-sm font-semibold">
                    Vue d&apos;ensemble
                  </CardTitle>
                  <CardDescription className="truncate text-xs">
                    Performance ce mois-ci
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="px-5 pt-5 pb-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Revenu mensuel
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span className="text-[1.75rem] leading-none font-semibold tracking-tight tabular-nums">
                        24 860 €
                      </span>
                      <Badge
                        variant="secondary"
                        className="rounded-full bg-emerald-500/10 px-2 text-[11px] font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                      >
                        <TrendingUp className="size-3" />
                        +18,2 %
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-muted-foreground">
                      Clients actifs
                    </p>
                    <p className="mt-1.5 text-lg leading-none font-semibold tracking-tight tabular-nums">
                      1 284
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex h-32 items-end gap-1 sm:gap-2">
                  {revenueData.map((item) => (
                    <div
                      key={item.month}
                      className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                    >
                      <div className="flex min-h-0 w-full min-w-0 flex-1 items-end">
                        <div
                          className={cn(
                            "w-full rounded-md",
                            "current" in item && item.current
                              ? "bg-linear-to-t from-indigo-600 to-violet-400 shadow-sm shadow-indigo-500/30"
                              : "bg-foreground/[0.07]",
                          )}
                          style={{ height: `${item.value}%` }}
                        />
                      </div>
                      <span
                        className={cn(
                          "text-[9px] leading-none whitespace-nowrap sm:text-[10px]",
                          "current" in item && item.current
                            ? "font-semibold text-foreground"
                            : "font-medium text-muted-foreground/60",
                        )}
                      >
                        {item.month}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notification de paiement */}
            <div className="hero-float absolute -top-5 -right-3 z-20 flex w-48 items-center gap-3 rounded-2xl bg-card/95 p-3 shadow-xl shadow-indigo-950/10 ring-1 ring-foreground/10 backdrop-blur-md sm:-right-6">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CircleCheckBig className="size-[18px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">Paiement reçu</p>
                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground">
                    +1 240 €
                  </span>{" "}
                  · à l&apos;instant
                </p>
              </div>
            </div>

            {/* Progression des tâches */}
            <div className="hero-float-slow absolute -bottom-7 -left-3 z-20 w-52 rounded-2xl bg-card/95 p-3.5 shadow-xl shadow-indigo-950/10 ring-1 ring-foreground/10 backdrop-blur-md sm:-left-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <ListChecks className="size-3.5" />
                  </span>
                  <span className="text-xs font-semibold">
                    Tâches terminées
                  </span>
                </div>
                <span className="text-xs font-semibold tabular-nums">
                  87 %
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[87%] rounded-full bg-linear-to-r from-indigo-500 to-violet-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
