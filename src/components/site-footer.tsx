import { Link } from "@tanstack/react-router";

import { address } from "@/lib/salon";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-3 sm:px-8">
        <div>
          <p className="font-display text-3xl font-medium">Osélia</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.32em] opacity-70">
            Hair &amp; Beauty
          </p>
        </div>
        <div className="text-sm leading-relaxed">
          <p className="mb-2 text-[11px] uppercase tracking-[0.2em] opacity-60">Besök oss</p>
          <p>{address.street}</p>
          <p>{address.postal}</p>
          <a
            href={address.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block underline underline-offset-4"
          >
            Visa på karta
          </a>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p className="mb-0 text-[11px] uppercase tracking-[0.2em] opacity-60">Sidor</p>
          <Link to="/behandlingar" className="underline-offset-4 hover:underline">
            Behandlingar &amp; priser
          </Link>
          <Link to="/boka" className="underline-offset-4 hover:underline">
            Boka tid
          </Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs opacity-60 sm:px-8">
          © Osélia Hair &amp; Beauty, Kristianstad
        </p>
      </div>
    </footer>
  );
}
