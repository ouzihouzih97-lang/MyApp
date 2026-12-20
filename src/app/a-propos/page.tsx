import type { Metadata } from "next";
import {
  ArrowRight,
  Blocks,
  Check,
  Construction,
  Eye,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Telescope,
} from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: "À propos — MyApp",
  description:
    "Découvrez la mission, la vision, l'approche et les engagements de MyApp, l'assistant de gestion commerciale pensé pour les commerçants sénégalais.",
};

const pillarIcons = {
  mission: Target,
  vision: Telescope,
  positioning: Layers,
} as const;

const commitmentIcons = {
  simplicity: Smartphone,
  transparency: Eye,
  privacy: ShieldCheck,
  adaptability: Blocks,
} as const;

function AboutHero() {
  const { badge, title, description, actions, facts } = aboutContent.hero;

  return (
    <section
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-48 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl dark:bg-brand/30" />
        <div className="absolute top-1/2 -right-28 size-80 rounded-full bg-growth/10 blur-3xl dark:bg-growth/15" />
        <div className="absolute -bottom-32 -left-20 size-72 rounded-full bg-highlight/15 blur-3xl dark:bg-highlight/10" />
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-20 text-center sm:py-24 lg:py-28">
        <Badge
          variant="outline"
          className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
        >
          <Store className="text-brand-ink" aria-hidden="true" />
          {badge}
        </Badge>

        <h1
          id="about-title"
          className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem] lg:leading-[1.06]"
        >
          {title.lead}{" "}
          <span className="text-brand-ink">{title.highlight}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>

        <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button
            size="lg"
            nativeButton={false}
            render={<a href={actions.primary.href} />}
            className="h-12 gap-2 rounded-full px-7 text-sm font-semibold shadow-lg shadow-primary/25 dark:shadow-primary/30"
          >
            {actions.primary.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            nativeButton={false}
            render={<a href={actions.secondary.href} />}
            className="h-12 gap-2 rounded-full px-7 text-sm font-semibold"
          >
            {actions.secondary.label}
          </Button>
        </div>

        <dl className="mt-12 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3.5 backdrop-blur-sm"
            >
              <dt className="text-xs font-medium text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Pillars() {
  const { title, description, items } = aboutContent.pillars;

  return (
    <section
      aria-labelledby="pillars-title"
      className="border-y border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="pillars-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          >
            {title.lead}{" "}
            <span className="text-brand-ink">{title.highlight}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {items.map((item) => {
            const Icon = pillarIcons[item.icon];

            return (
              <Card
                key={item.title}
                className="h-full gap-5 rounded-3xl py-7 shadow-sm sm:py-8"
              >
                <CardHeader className="gap-4 px-6 sm:px-7">
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-2xl bg-brand/10 text-brand-ink dark:bg-brand-ink/15"
                  >
                    <Icon className="size-5" strokeWidth={1.9} />
                  </span>
                  <CardTitle
                    role="heading"
                    aria-level={3}
                    className="text-lg font-semibold tracking-tight sm:text-xl"
                  >
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 text-sm leading-relaxed text-muted-foreground sm:px-7 sm:text-[0.9375rem]">
                  {item.description}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const { badge, title, description, steps, brandPanel } =
    aboutContent.approach;

  return (
    <section
      aria-labelledby="approach-title"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:px-8">
        <div>
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <Sparkles className="text-brand-ink" aria-hidden="true" />
            {badge}
          </Badge>

          <h2
            id="approach-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          >
            {title.lead}{" "}
            <span className="text-brand-ink">{title.highlight}</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {description}
          </p>

          <ol className="mt-8 space-y-6 sm:mt-10">
            {steps.map((step) => (
              <li key={step.number} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand-ink dark:bg-brand-ink/15"
                >
                  {step.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground sm:text-[0.9375rem]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-brand p-7 text-brand-foreground shadow-xl shadow-brand/20 sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)]" />
            <div className="absolute -right-16 -bottom-16 size-56 rounded-full bg-growth/30 blur-3xl" />
          </div>

          <div className="relative">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="flex size-14 items-center justify-center rounded-2xl bg-white/10 text-lg font-semibold tracking-wide ring-1 ring-white/25"
              >
                {brandPanel.monogram}
              </span>
              <div>
                <p className="text-xl font-semibold tracking-tight">
                  {brandPanel.name}
                </p>
                <p className="text-sm text-white/75">{brandPanel.role}</p>
              </div>
            </div>

            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {brandPanel.modules.map((module) => (
                <li
                  key={module}
                  className="flex items-center gap-2.5 rounded-xl bg-white/[0.07] px-3 py-2.5 text-[0.8125rem] font-medium ring-1 ring-white/10"
                >
                  <Check
                    className="size-4 shrink-0 text-highlight"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  {module}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs text-white/70">{brandPanel.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Commitments() {
  const { badge, title, description, items } = aboutContent.commitments;

  return (
    <section
      aria-labelledby="commitments-title"
      className="border-y border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <ShieldCheck className="text-brand-ink" aria-hidden="true" />
            {badge}
          </Badge>

          <h2
            id="commitments-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          >
            {title.lead}{" "}
            <span className="text-brand-ink">{title.highlight}</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {items.map((item) => {
            const Icon = commitmentIcons[item.icon];

            return (
              <Card
                key={item.title}
                className="h-full gap-4 rounded-2xl py-6 shadow-sm sm:py-7"
              >
                <CardHeader className="gap-3 px-6 sm:px-7">
                  <span
                    aria-hidden="true"
                    className="flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand-ink dark:bg-brand-ink/15"
                  >
                    <Icon className="size-[1.15rem]" strokeWidth={1.9} />
                  </span>
                  <CardTitle
                    role="heading"
                    aria-level={3}
                    className="text-lg font-semibold tracking-tight"
                  >
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 text-sm leading-relaxed text-muted-foreground sm:px-7 sm:text-[0.9375rem]">
                  {item.description}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductStatus() {
  const { badge, title, description, cta } = aboutContent.status;

  return (
    <section aria-labelledby="status-title" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-4xl px-6 lg:px-8">
        <Card className="relative gap-0 overflow-hidden rounded-3xl bg-highlight/[0.08] px-6 py-10 text-center shadow-sm ring-1 ring-highlight/50 sm:px-12 sm:py-12 dark:bg-highlight/[0.06]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-20 -right-12 size-56 rounded-full bg-highlight/20 blur-3xl" />
          </div>

          <div className="relative flex flex-col items-center">
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-2xl bg-highlight/20 text-warning-ink ring-1 ring-highlight/40"
            >
              <Construction className="size-5" strokeWidth={1.9} />
            </span>

            <Badge
              variant="outline"
              className="mt-5 h-7 rounded-full border-highlight/50 bg-background/70 px-3 text-xs font-semibold text-warning-ink"
            >
              {badge}
            </Badge>

            <h2
              id="status-title"
              className="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
            >
              {title}
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
              {description}
            </p>

            <Button
              size="lg"
              nativeButton={false}
              render={<a href={cta.href} />}
              className="mt-8 h-12 gap-2 rounded-full px-7 text-sm font-semibold shadow-lg shadow-primary/25 dark:shadow-primary/30"
            >
              {cta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <AboutHero />
        <Pillars />
        <Approach />
        <Commitments />
        <ProductStatus />
      </main>
      <SiteFooter />
    </>
  );
}
