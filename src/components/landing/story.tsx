import { Compass, Quote } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { storyContent } from "@/content/landing";

export function Story() {
  const { badge, title, founder, paragraphs } = storyContent;
  const [intro, ...body] = paragraphs;

  return (
    <section
      id="storytelling"
      aria-labelledby="story-title"
      className="relative border-t border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <Compass className="text-brand-ink" aria-hidden="true" />
            {badge}
          </Badge>

          <h2
            id="story-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          >
            {title.lead}{" "}
            <span className="text-brand-ink">
              {title.highlight}
            </span>
          </h2>
        </div>

        <Card className="relative mx-auto mt-12 max-w-5xl gap-0 overflow-hidden rounded-[1.75rem] bg-card py-0 shadow-lg shadow-brand/5 ring-1 ring-border/70 sm:mt-14">
          <div className="grid lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[21rem_minmax(0,1fr)]">
            {/* Emplacement visuel : remplacer par un visuel officiel de MyApp. */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden bg-brand px-6 py-8 text-center text-brand-foreground sm:flex-row sm:gap-5 sm:px-8 sm:py-10 sm:text-left lg:flex-col lg:gap-0 lg:px-6 lg:py-12 lg:text-center xl:px-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:36px_36px] opacity-80 [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />
                <div className="absolute -right-12 -bottom-16 size-48 rounded-full bg-growth/30 blur-3xl" />
                <div className="absolute -top-14 -left-12 size-44 rounded-full bg-info/20 blur-3xl" />
              </div>

              <Quote
                aria-hidden="true"
                className="absolute top-5 left-5 size-8 text-brand-foreground/20 sm:size-10"
                strokeWidth={1.75}
              />

              <Avatar className="relative size-20 shadow-xl ring-4 ring-brand-foreground/15 sm:size-24 lg:size-28">
                <AvatarFallback className="bg-brand-foreground text-3xl font-semibold text-brand sm:text-4xl">
                  {founder.initials}
                </AvatarFallback>
              </Avatar>

              <div className="relative mt-4 sm:mt-0 lg:mt-5">
                <p className="text-lg font-semibold tracking-tight">
                  {founder.name}
                </p>
                <p className="mt-1 text-sm text-brand-foreground/70">
                  {founder.role}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-10 lg:py-12 xl:px-12">
              <p className="text-lg leading-relaxed font-medium tracking-tight text-pretty text-foreground sm:text-xl">
                {intro}
              </p>

              {body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
