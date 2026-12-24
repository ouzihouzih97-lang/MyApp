import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

type AuthPageProps = {
  badge: string;
  badgeIcon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  footerLinkLabel: string;
  footerLinkHref: string;
};

export function AuthPage({
  badge,
  badgeIcon: BadgeIcon,
  title,
  description,
  children,
  footerText,
  footerLinkLabel,
  footerLinkHref,
}: AuthPageProps) {
  return (
    <>
      <SiteHeader />
      <main className="relative isolate flex flex-1 items-center overflow-hidden py-10 sm:py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_35%,black,transparent)]" />
          <div className="absolute -top-40 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl dark:bg-brand/30" />
          <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-growth/10 blur-3xl dark:bg-growth/15" />
          <div className="absolute top-1/4 -left-20 size-64 rounded-full bg-highlight/15 blur-3xl dark:bg-highlight/10" />
        </div>

        <div className="mx-auto w-full max-w-lg px-4 sm:px-6">
          <Card className="relative gap-0 rounded-[1.75rem] bg-card py-0 shadow-xl shadow-brand/10 ring-1 ring-border/70">
            <CardHeader className="gap-3 border-b border-border/60 bg-muted/30 px-6 pt-7 pb-6 sm:px-8 sm:pt-8">
              <Badge
                variant="outline"
                className="h-7 w-fit gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
              >
                <BadgeIcon className="text-brand-ink" aria-hidden="true" />
                {badge}
              </Badge>

              <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                {title}
              </h1>
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
                {description}
              </p>
            </CardHeader>

            <CardContent className="px-6 py-6 sm:px-8 sm:py-7">
              {children}
            </CardContent>

            <CardFooter className="flex-wrap justify-center gap-x-1.5 gap-y-1 border-t border-border/60 bg-muted/30 px-6 py-4 text-center text-sm text-muted-foreground sm:px-8">
              <span>{footerText}</span>
              <Link
                href={footerLinkHref}
                className="rounded-sm font-semibold text-growth-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {footerLinkLabel}
              </Link>
            </CardFooter>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
