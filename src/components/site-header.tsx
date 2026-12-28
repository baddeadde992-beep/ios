import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const linkClass =
  "text-[13px] uppercase tracking-[0.16em] text-foreground/80 transition-colors hover:text-brand";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const props = onNavigate ? { onClick: onNavigate } : {};
  return (
    <>
      <Link to="/behandlingar" className={linkClass} {...props}>
        Behandlingar
      </Link>
      <Link to="/" hash="personal" className={linkClass} {...props}>
        Personal
      </Link>
      <Link to="/" hash="omdomen" className={linkClass} {...props}>
        Omdömen
      </Link>
      <Link to="/" hash="hitta-hit" className={linkClass} {...props}>
        Hitta hit
      </Link>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <Link to="/" className="min-w-0 leading-none">
          <span className="block font-display text-3xl font-medium tracking-tight">Osélia</span>
          <span className="mt-1 block text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            Hair &amp; Beauty
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Huvudmeny">
          <NavLinks />
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/boka"
            className="bg-primary px-5 py-2.5 text-[13px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-brand"
          >
            Boka tid
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="flex size-10 items-center justify-center border border-border md:hidden"
              aria-label="Öppna meny"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <SheetTitle className="font-display text-2xl font-medium">Meny</SheetTitle>
              <nav className="mt-4 flex flex-col gap-6 px-4" aria-label="Mobilmeny">
                <NavLinks onNavigate={() => setOpen(false)} />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
