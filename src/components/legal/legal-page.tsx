import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Info,
  List,
  Scale,
  ShieldCheck,
} from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  legalDocuments,
  type LegalBlock,
  type LegalDocument,
} from "@/content/legal";
import { cn } from "@/lib/utils";

const documentIcons = {
  "mentions-legales": Scale,
  "politique-de-confidentialite": ShieldCheck,
  "conditions-generales-de-vente": FileText,
} as const;

function RichText({ text }: { text: string }) {
  const tokens = text.split(/(\[[^\]]+\]|\*\*[^*]+\*\*)/g);

  return (
    <>
      {tokens.map((token, index) => {
        if (/^\[[^\]]+\]$/.test(token)) {
          return (
            <span
              key={index}
              className="box-decoration-clone rounded-md bg-highlight/20 px-1 py-0.5 font-medium text-warning-ink ring-1 ring-highlight/40"
            >
              {token}
            </span>
          );
        }

        if (/^\*\*[^*]+\*\*$/.test(token)) {
          return (
            <strong key={index} className="font-semibold text-foreground">
              {token.slice(2, -2)}
            </strong>
          );
        }

        return <Fragment key={index}>{token}</Fragment>;
      })}
    </>
  );
}

function LegalBlockView({ block }: { block: LegalBlock }) {
  if (block.kind === "paragraph") {
    return (
      <p>
        <RichText text={block.text} />
      </p>
    );
  }

  if (block.kind === "list") {
    return (
      <ul className="space-y-2.5">
        {block.items.map((item, index) => (
          <li key={index} className="flex gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-growth"
            />
            <span className="min-w-0 flex-1">
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <dl className="overflow-hidden rounded-2xl border border-border/70 bg-muted/30">
      {block.items.map((item) => (
        <div
          key={item.label}
          className="grid gap-1 border-t border-border/60 px-4 py-3 first:border-t-0 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] sm:gap-4 sm:px-5"
        >
          <dt className="text-xs font-medium text-muted-foreground sm:text-[0.8125rem]">
            {item.label}
          </dt>
          <dd className="text-sm font-medium text-foreground">
            <RichText text={item.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function TocLinks({
  sections,
  className,
}: {
  sections: LegalDocument["sections"];
  className?: string;
}) {
  return (
    <ol className={cn("grid gap-0.5 text-[0.8125rem] leading-snug", className)}>
      {sections.map((section, index) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="group flex items-baseline gap-2 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <span
              aria-hidden="true"
              className="w-5 shrink-0 text-right font-mono text-[0.6875rem] font-medium text-muted-foreground"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0 group-hover:text-brand-ink">
              {section.title}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function LegalHero({
  document,
  isDraft,
}: {
  document: LegalDocument;
  isDraft: boolean;
}) {
  const Icon = documentIcons[document.slug];

  return (
    <section
      aria-labelledby="legal-title"
      className="relative isolate overflow-hidden border-b border-border/40"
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

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-16 text-center sm:py-20 lg:py-24">
        <Badge
          variant="outline"
          className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
        >
          <Icon className="text-brand-ink" aria-hidden="true" />
          {document.badge}
        </Badge>

        <h1
          id="legal-title"
          className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-[1.08]"
        >
          {document.title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {document.description}
        </p>

        <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-muted-foreground">
          <CalendarDays className="size-4" aria-hidden="true" />
          <span>
            Dernière mise à jour : <RichText text={document.updatedAt} />
          </span>
        </p>

        {isDraft ? (
          <Card className="mt-7 w-full max-w-2xl gap-0 rounded-2xl bg-highlight/[0.08] py-0 text-left shadow-none ring-1 ring-highlight/50 dark:bg-highlight/[0.06]">
            <CardContent className="flex items-start gap-3 px-5 py-4">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-highlight/20 text-warning-ink ring-1 ring-highlight/40"
              >
                <Info className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Document en cours de finalisation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Les mentions entre crochets doivent être complétées avant
                  l&apos;ouverture commerciale du service.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </section>
  );
}

export function LegalPage({ document }: { document: LegalDocument }) {
  const isDraft = JSON.stringify(document).includes("[");
  const otherDocuments = Object.values(legalDocuments).filter(
    (item) => item.slug !== document.slug,
  );

  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <LegalHero document={document} isDraft={isDraft} />

        <section
          aria-label="Contenu du document"
          className="py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-10 lg:px-8">
            <Card className="gap-0 rounded-2xl py-0 shadow-sm lg:hidden">
              <Accordion multiple={false}>
                <AccordionItem value="sommaire" className="border-0">
                  <AccordionTrigger className="cursor-pointer items-center gap-2.5 rounded-2xl px-5 py-4 text-left text-sm font-semibold hover:text-brand-ink hover:no-underline focus-visible:ring-inset">
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand-ink ring-1 ring-brand/20 dark:bg-brand-ink/10 dark:ring-brand-ink/25"
                    >
                      <List className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">Sommaire</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-4">
                    <nav aria-label="Sommaire du document">
                      <TocLinks sections={document.sections} />
                    </nav>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </Card>

            <aside className="hidden lg:sticky lg:top-24 lg:block">
              <Card className="gap-0 rounded-2xl py-0 shadow-sm lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                <CardHeader className="border-b border-border/60 px-5 py-4">
                  <CardTitle className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                    <List
                      className="size-4 text-brand-ink"
                      aria-hidden="true"
                    />
                    Sommaire
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-3 py-3">
                  <nav aria-label="Sommaire du document">
                    <TocLinks sections={document.sections} />
                  </nav>
                </CardContent>
              </Card>
            </aside>

            <div className="min-w-0 space-y-6">
              <Card className="gap-0 rounded-3xl py-0 shadow-sm">
                {document.sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="scroll-mt-24 border-b border-border/60 px-5 py-7 last:border-b-0 sm:px-8 sm:py-9"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand/10 font-mono text-[0.7rem] font-semibold text-brand-ink ring-1 ring-brand/20 dark:bg-brand-ink/10 dark:ring-brand-ink/25"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2
                        id={`${section.id}-title`}
                        className="text-lg font-semibold tracking-tight text-balance sm:text-xl"
                      >
                        {section.title}
                      </h2>
                    </div>

                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground text-pretty sm:mt-5 sm:pl-[3.25rem] sm:text-[0.9375rem] sm:leading-7">
                      {section.blocks.map((block, blockIndex) => (
                        <LegalBlockView key={blockIndex} block={block} />
                      ))}
                    </div>
                  </section>
                ))}
              </Card>

              <Card className="gap-0 rounded-2xl py-0 shadow-sm">
                <CardContent className="px-5 py-5 sm:px-6">
                  <p className="text-sm font-semibold tracking-tight">
                    Voir aussi
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {otherDocuments.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/${item.slug}`}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-brand/30 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                        >
                          {item.title}
                          <ArrowRight
                            className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-brand-ink"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
