import {
  ArrowRight,
  Check,
  Package,
  ShoppingCart,
  Users,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { heroContent } from "@/content/landing";

const proofIcons = {
  Ventes: ShoppingCart,
  Stocks: Package,
  Dépenses: Wallet,
  Clients: Users,
} as const;

export function Hero() {
  const { title, description, benefits, cta, proof } = heroContent;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex flex-1 flex-col justify-center overflow-hidden"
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

      <div className="hero-rise mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-20 text-center sm:py-24 lg:py-28">
        <h1
          id="hero-title"
          className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.08] lg:text-[3.4rem] lg:leading-[1.05] xl:text-6xl xl:leading-[1.05]"
        >
          {title.lead}{" "}
          <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-sky-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-sky-300">
            {title.highlight}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>

        <ul className="mt-8 flex flex-col items-start gap-3 text-left sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-2">
          {benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-2 text-sm font-medium text-foreground sm:text-[0.9375rem]"
            >
              <span
                aria-hidden="true"
                className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
              >
                <Check className="size-3.5" strokeWidth={2.5} />
              </span>
              {benefit}
            </li>
          ))}
        </ul>

        <Button
          size="lg"
          nativeButton={false}
          render={<a href={cta.href} />}
          className="mt-9 h-12 gap-2 rounded-full px-7 text-sm font-semibold shadow-lg shadow-indigo-600/20 dark:shadow-indigo-950/40"
        >
          {cta.label}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <div className="flex items-center -space-x-2" aria-hidden="true">
            {proof.labels.map((label) => {
              const ProofIcon = proofIcons[label];

              return (
                <span
                  key={label}
                  className="flex size-10 items-center justify-center rounded-full border-2 border-background bg-indigo-500/10 text-indigo-600 shadow-sm dark:bg-indigo-500/15 dark:text-indigo-400"
                >
                  <ProofIcon className="size-4" />
                </span>
              );
            })}
          </div>

          <p className="max-w-sm text-sm text-pretty text-muted-foreground sm:max-w-xs sm:text-left">
            {proof.message}
          </p>
        </div>
      </div>
    </section>
  );
}
