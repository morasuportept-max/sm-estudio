"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LotusMark } from "@/components/visuals/Lotus";
import { NAV_LINKS, STUDIO } from "@/lib/site-content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-[72px] items-center justify-between gap-6">
        <a href="#hero" className="flex min-h-11 items-center gap-3 rounded-full pr-2" aria-label={`${STUDIO.name}, voltar ao início`}>
          <span className="flex size-10 items-center justify-center rounded-full border bg-card text-gold-ink">
            <LotusMark className="size-6" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-medium">{STUDIO.name}</span>
            <span className="mt-1 hidden text-[11px] font-medium text-muted-foreground sm:block">
              {STUDIO.tagline}
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] text-foreground/75 transition-colors hover:bg-foreground/[0.05] hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={STUDIO.whatsappUrl} target="_blank" rel="noopener noreferrer">
              Marcar aula
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Abrir menu">
                <Menu strokeWidth={1.25} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[86vw] max-w-sm flex-col gap-6 pt-16">
              <SheetHeader className="text-left">
                <SheetTitle className="font-display text-2xl">{STUDIO.name}</SheetTitle>
                <SheetDescription>Yoga, Pilates e relaxamento no {STUDIO.locality}.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="flex min-h-14 items-center border-b font-display text-2xl transition-colors hover:text-primary"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <Separator className="mt-auto" />
              <Button asChild size="lg">
                <a href={STUDIO.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Marcar aula
                </a>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
