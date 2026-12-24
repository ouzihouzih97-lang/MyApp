import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LayoutDashboard } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { auth } from "@/lib/auth";

export const instant = false;

export const metadata: Metadata = {
  title: "Tableau de bord — MyApp",
  description: "Votre espace de gestion MyApp.",
};

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/connexion");
  }

  const firstName = session.user.name.trim().split(/\s+/)[0];

  return (
    <>
      <SiteHeader
        user={{
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
        }}
      />
      <main className="relative isolate flex flex-1 items-center overflow-hidden py-10 sm:py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_35%,black,transparent)]" />
          <div className="absolute -top-40 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl dark:bg-brand/30" />
          <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-growth/10 blur-3xl dark:bg-growth/15" />
        </div>

        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <Card className="relative gap-0 rounded-[1.75rem] bg-card py-0 shadow-xl shadow-brand/10 ring-1 ring-border/70">
            <CardHeader className="gap-3 border-b border-border/60 bg-muted/30 px-6 pt-8 pb-6 sm:px-9 sm:pt-10 sm:pb-8">
              <Badge
                variant="outline"
                className="h-7 w-fit gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
              >
                <LayoutDashboard className="text-brand-ink" aria-hidden="true" />
                Tableau de bord
              </Badge>

              <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                {firstName ? `Bienvenue ${firstName}` : "Bienvenue"}
              </h1>
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
                Votre espace de gestion est prêt.
              </p>
            </CardHeader>

            <CardContent className="px-6 py-8 sm:px-9 sm:py-10">
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-10 text-center">
                <span className="flex size-11 items-center justify-center rounded-full bg-background text-growth-ink ring-1 ring-border">
                  <LayoutDashboard className="size-5" aria-hidden="true" />
                </span>
                <p className="text-sm font-medium text-foreground">
                  Votre tableau de bord est en préparation.
                </p>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  Les informations de votre commerce apparaîtront ici
                  prochainement.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
