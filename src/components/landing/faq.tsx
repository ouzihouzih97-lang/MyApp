import { MessageCircleQuestion } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { faqContent } from "@/content/landing";

export function Faq() {
  const { badge, title, description, items } = faqContent;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative border-t border-border/40 bg-muted/20 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="h-7 gap-1.5 rounded-full border-border/80 bg-background px-3 text-xs font-semibold text-muted-foreground"
          >
            <MessageCircleQuestion
              className="text-indigo-600 dark:text-indigo-400"
              aria-hidden="true"
            />
            {badge}
          </Badge>

          <h2
            id="faq-title"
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

        <Card className="mx-auto mt-10 max-w-3xl gap-0 rounded-3xl py-2 shadow-sm sm:mt-12 sm:py-3">
          <Accordion
            multiple={false}
            defaultValue={[items[0].id]}
            className="px-2 sm:px-3"
          >
            {items.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-border/60 px-3 sm:px-5"
              >
                <AccordionTrigger className="cursor-pointer items-center gap-4 py-4 text-left text-[0.9375rem] leading-snug font-medium hover:text-indigo-700 hover:no-underline sm:py-5 sm:text-base dark:hover:text-indigo-300">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground sm:pb-5 sm:text-[0.9375rem]">
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </section>
  );
}
