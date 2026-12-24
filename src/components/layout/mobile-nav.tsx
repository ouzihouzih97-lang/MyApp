"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import { HeaderCta } from "@/components/layout/header-cta";
import { NavLinks } from "@/components/layout/nav-links";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type MobileNavProps = {
  showCta?: boolean;
};

export function MobileNav({ showCta = true }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="size-10 rounded-full lg:hidden"
          />
        }
      >
        <Menu className="size-5" aria-hidden="true" />
        <span className="sr-only">Ouvrir le menu</span>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="max-w-[85vw] gap-0 border-l border-border/70 bg-background/95 p-0 text-foreground backdrop-blur-xl data-[side=right]:w-80"
      >
        <SheetHeader className="flex-row items-center justify-between gap-3 border-b border-border/60 px-5 py-3.5">
          <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Accédez aux sections du site et à l&apos;offre MyApp.
          </SheetDescription>
          <SiteLogo onClick={close} />
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="size-10 rounded-full"
                aria-label="Fermer le menu"
              />
            }
          >
            <X className="size-5" aria-hidden="true" />
          </SheetClose>
        </SheetHeader>

        <nav
          aria-label="Navigation mobile"
          className="flex-1 overflow-y-auto px-3 py-4"
        >
          <NavLinks
            className="flex flex-col gap-1"
            linkClassName="flex w-full items-center rounded-xl px-3.5 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            onNavigate={close}
          />
        </nav>

        {showCta ? (
          <div className="mt-auto border-t border-border/60 bg-muted/30 px-5 py-5">
            <HeaderCta className="h-11 w-full gap-2 px-5" onClick={close} />
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
