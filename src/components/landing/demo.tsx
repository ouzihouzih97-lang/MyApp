import { CirclePlay, Clapperboard } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { demoContent } from "@/content/landing";

export function Demo() {
  const { badge, title, description, placeholder } = demoContent;

  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <CirclePlay
              className="text-brand-ink"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="demo-title"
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

        <div className="relative mx-auto mt-12 w-full max-w-4xl sm:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute top-1/2 left-1/2 h-72 w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-growth/[0.08] blur-3xl dark:bg-growth/10" />
            <div className="absolute -top-6 right-0 size-44 rounded-full bg-brand/[0.07] blur-3xl dark:bg-brand-ink/10" />
            <div className="absolute -bottom-6 left-0 size-44 rounded-full bg-highlight/[0.08] blur-3xl dark:bg-highlight/[0.06]" />
          </div>

          {/* Cadre ordinateur portable : purement décoratif. */}
          <div className="relative">
            <div className="relative rounded-t-[1.25rem] bg-brand px-2 shadow-2xl shadow-brand/25 ring-1 ring-white/15 sm:rounded-t-[1.75rem] sm:px-3 dark:shadow-black/50">
              <div
                aria-hidden="true"
                className="flex h-4 items-center justify-center sm:h-5"
              >
                <span className="size-1.5 rounded-full bg-white/30 sm:size-2" />
              </div>

              {/* Emplacement réservé : aucune vidéo fictive n'est affichée. */}
              <Card className="relative aspect-video w-full gap-0 overflow-hidden rounded-t-xl rounded-b-none border-0 bg-card py-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:40px_40px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black_85%)]" />
                  <div className="absolute top-1/2 left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-growth/[0.08] blur-3xl dark:bg-growth/10" />
                  <div className="absolute -right-10 -bottom-14 size-44 rounded-full bg-brand/[0.07] blur-3xl dark:bg-brand-ink/10" />
                </div>

                <div className="relative flex h-full flex-1 flex-col items-center justify-center gap-2 px-4 py-4 text-center sm:gap-4 sm:px-6 sm:py-6">
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-full bg-brand/[0.07] text-brand-ink ring-1 ring-brand/15 sm:size-16 lg:size-20 dark:bg-brand-ink/10 dark:ring-brand-ink/20"
                  >
                    <Clapperboard className="size-5 sm:size-7 lg:size-8" />
                  </span>
                  <div className="max-w-md">
                    <p className="text-sm font-semibold text-foreground sm:text-base lg:text-lg">
                      {placeholder.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {placeholder.description}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Base de l'ordinateur */}
            <div
              aria-hidden="true"
              className="relative left-1/2 -mt-px h-3.5 w-[calc(100%+2rem)] -translate-x-1/2 rounded-b-[0.9rem] border border-t-0 border-slate-300/70 bg-linear-to-b from-slate-200 via-slate-300 to-slate-400 shadow-xl shadow-brand/20 sm:h-4 sm:rounded-b-[1.2rem] dark:border-slate-500/30 dark:from-slate-600 dark:via-slate-700 dark:to-slate-800 dark:shadow-black/40"
            >
              <span className="absolute top-0 left-1/2 h-1.5 w-14 -translate-x-1/2 rounded-b-full bg-slate-400/70 sm:w-20 dark:bg-black/40" />
            </div>

            <div
              aria-hidden="true"
              className="mx-auto mt-3 h-2.5 w-3/5 rounded-[100%] bg-brand/10 blur-md dark:bg-black/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
