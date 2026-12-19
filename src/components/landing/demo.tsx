import { CirclePlay, Play } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { demoContent } from "@/content/landing";

export function Demo() {
  const { badge, title, description, placeholder } = demoContent;

  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <CirclePlay
              className="text-indigo-600 dark:text-indigo-400"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="demo-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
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

        <Card className="relative mx-auto mt-10 aspect-video w-full max-w-4xl gap-0 overflow-hidden rounded-3xl border-0 bg-muted/30 py-0 shadow-sm ring-1 ring-foreground/10 sm:mt-12">
          {/* Décor de fond */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:44px_44px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div className="absolute top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/15" />
          </div>

          <div className="relative flex h-full flex-1 flex-col items-center justify-center gap-3 px-4 text-center sm:gap-4">
            {/* Emplacement réservé : à remplacer par le lecteur vidéo quand la vidéo sera fournie. */}
            <span
              aria-hidden="true"
              className="flex size-14 items-center justify-center rounded-full bg-background text-foreground shadow-md ring-1 ring-foreground/10 sm:size-20"
            >
              <Play className="size-6 translate-x-0.5 fill-current sm:size-8" />
            </span>
            <div className="max-w-md">
              <p className="text-sm font-semibold text-foreground sm:text-lg">
                {placeholder.title}
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {placeholder.description}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
