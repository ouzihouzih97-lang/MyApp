import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { storyContent } from "@/content/landing";

export function Story() {
  const { title, founder, paragraphs } = storyContent;
  const [intro, ...body] = paragraphs;

  return (
    <section
      id="storytelling"
      aria-labelledby="story-title"
      className="relative border-t border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="story-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          >
            {title.lead}{" "}
            <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-300">
              {title.highlight}
            </span>
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:mt-14 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start lg:gap-12">
          {/* Emplacement portrait : remplacer par la vraie photo du fondateur. */}
          <Card className="relative mx-auto aspect-square w-full max-w-[17rem] gap-0 overflow-hidden rounded-3xl border-0 bg-muted/30 py-0 shadow-sm ring-1 ring-foreground/10 sm:max-w-xs lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:36px_36px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
              <div className="absolute -right-10 -bottom-10 size-48 rounded-full bg-violet-500/10 blur-2xl" />
              <div className="absolute -top-10 -left-10 size-48 rounded-full bg-indigo-500/10 blur-2xl" />
            </div>

            <div className="relative flex h-full flex-1 items-center justify-center p-6">
              <Avatar className="size-28 shadow-lg ring-4 ring-background/70 sm:size-32">
                <AvatarFallback className="bg-linear-to-br from-indigo-500 to-violet-600 text-3xl font-semibold text-white sm:text-4xl">
                  {founder.initials}
                </AvatarFallback>
              </Avatar>
            </div>
          </Card>

          <div className="min-w-0">
            <p className="text-lg leading-relaxed font-medium text-pretty text-foreground sm:text-xl">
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

            <div className="mt-6 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {founder.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {founder.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
