import { createFileRoute } from "@tanstack/react-router";

import { ServiceRow } from "@/components/service-row";
import { categories } from "@/lib/salon";

const title = "Behandlingar & priser – Osélia Hair & Beauty";
const description =
  "Prislista för frisör, hudvård, Alexandrit laser, naglar och massage hos Osélia Hair & Beauty i Kristianstad.";

export const Route = createFileRoute("/behandlingar")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Treatments,
});

function Treatments() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
      <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Prislista</p>
      <h1 className="mt-4 font-display text-5xl leading-tight font-medium sm:text-6xl">
        Behandlingar &amp; priser
      </h1>
      <p className="mt-5 max-w-xl leading-relaxed font-light text-foreground/80">
        Alla priser i svenska kronor. Kampanjpriserna på hudvård gäller till 31 december.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Kategorier" className="lg:sticky lg:top-8 lg:self-start">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 border-y border-border py-4 text-sm lg:flex-col lg:gap-y-3 lg:border-y-0 lg:py-0">
            {categories.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="underline-offset-4 hover:text-brand hover:underline">
                  {c.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-16">
          {categories.map((c) => (
            <section key={c.id} id={c.id} className="scroll-mt-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-foreground pb-3">
                <h2 className="min-w-0 font-display text-3xl font-medium sm:text-4xl">{c.title}</h2>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {c.services.length}
                </span>
              </div>
              <ul>
                {c.services.map((s) => (
                  <ServiceRow key={s.name} service={s} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
