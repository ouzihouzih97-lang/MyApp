import { ArrowRight, Heart, Quote } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  featuredTestimonialContent,
  wallOfLoveContent,
} from "@/content/landing";
import { cn } from "@/lib/utils";

const avatarTones = {
  indigo:
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
  violet:
    "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  sky: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  emerald:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
} as const;

export function FeaturedTestimonial() {
  const { quote, author, disclaimer } = featuredTestimonialContent;

  return (
    <section
      id="temoignage"
      aria-label="Témoignage client"
      className="relative pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto w-full max-w-4xl px-6 lg:px-8">
        <Card className="relative gap-0 overflow-hidden rounded-3xl bg-muted/30 px-6 py-10 text-center shadow-sm sm:px-12 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-16 -right-10 size-48 rounded-full bg-indigo-500/10 blur-3xl" />
            <div className="absolute -bottom-16 -left-10 size-48 rounded-full bg-violet-500/10 blur-3xl" />
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="mx-auto flex size-10 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
            >
              <Quote className="size-5 fill-current" />
            </span>

            <blockquote className="mx-auto mt-5 max-w-2xl">
              <p className="text-lg leading-relaxed font-medium text-pretty text-foreground sm:text-xl lg:text-2xl lg:leading-snug">
                {quote}
              </p>
            </blockquote>

            <div className="mt-6 flex items-center justify-center gap-3">
              <Avatar className="size-10">
                <AvatarFallback
                  className={cn(
                    "text-xs font-semibold",
                    avatarTones[author.tone],
                  )}
                >
                  {author.initials}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <p className="text-sm font-semibold text-foreground">
                  {author.name}
                </p>
                <p className="text-xs text-muted-foreground">{author.role}</p>
              </div>
            </div>

            <p className="mt-6 text-xs text-muted-foreground">{disclaimer}</p>
          </div>
        </Card>
      </div>
    </section>
  );
}

export function WallOfLove() {
  const { badge, title, description, testimonials, disclaimer, cta } =
    wallOfLoveContent;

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
              className="text-indigo-600 dark:text-indigo-400"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="testimonials-title"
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

        <div className="mt-12 columns-1 gap-5 sm:mt-14 sm:columns-2 lg:columns-3 lg:gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="mb-5 gap-4 break-inside-avoid rounded-2xl px-5 py-5 shadow-sm sm:mb-6 sm:gap-5 sm:px-6 sm:py-6"
            >
              <Quote
                className="size-5 text-indigo-500/70 dark:text-indigo-400/80"
                aria-hidden="true"
              />

              <blockquote className="text-sm leading-relaxed text-pretty text-foreground/90 sm:text-[0.9375rem]">
                {testimonial.quote}
              </blockquote>

              <div className="flex items-center gap-3 border-t border-border/60 pt-4">
                <Avatar className="size-10">
                  <AvatarFallback
                    className={cn(
                      "text-xs font-semibold",
                      avatarTones[testimonial.tone],
                    )}
                  >
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs leading-snug text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground sm:mt-8">
          {disclaimer}
        </p>

        <div className="mt-10 flex justify-center sm:mt-12">
          <Button
            size="lg"
            nativeButton={false}
            render={<a href={cta.href} />}
            className="h-12 gap-2 rounded-full px-7 text-sm font-semibold shadow-lg shadow-indigo-600/20 dark:shadow-indigo-950/40"
          >
            {cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
