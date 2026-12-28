import { createFileRoute, Link } from "@tanstack/react-router";

import nails from "@/assets/nails.jpg.asset.json";
import reception from "@/assets/reception.webp.asset.json";
import salon from "@/assets/salon-interior.webp.asset.json";
import hero from "@/assets/salon-stations.webp.asset.json";
import skin from "@/assets/skin.jpg.asset.json";
import { ServiceRow } from "@/components/service-row";
import {
  address,
  campaigns,
  CAMPAIGN_UNTIL,
  categories,
  rating,
  reviews,
  staff,
} from "@/lib/salon";

const title = "Osélia Hair & Beauty – Frisör & skönhetssalong i Kristianstad";
const description =
  "Frisör, hudvård, laser, naglar och massage på Cardellsgatan 19 i Kristianstad. Se priser och skicka en bokningsförfrågan.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const eyebrow = "text-[11px] uppercase tracking-[0.24em] text-muted-foreground";
const primaryBtn =
  "inline-block bg-primary px-7 py-3.5 text-[13px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-brand";
const outlineBtn =
  "inline-block border border-foreground px-7 py-3.5 text-[13px] uppercase tracking-[0.16em] transition-colors hover:bg-foreground hover:text-background";

function Index() {
  const maxCount = Math.max(...rating.spread.map((r) => r.count));
  return (
    <>
      {/* Intro */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-center md:gap-16 md:py-20">
        <div>
          <p className={eyebrow}>Cardellsgatan 19 · Kristianstad</p>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Hår, hud och skönhet <em className="font-normal">under samma tak.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed font-light text-foreground/80">
            Osélia är en salong i centrala Kristianstad för klippning och färg, ansiktsbehandlingar,
            laser, naglar och massage.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/boka" className={primaryBtn}>
              Boka tid
            </Link>
            <Link to="/behandlingar" className={outlineBtn}>
              Behandlingar &amp; priser
            </Link>
          </div>
          <p className="mt-9 border-t border-border pt-5 text-sm text-muted-foreground">
            <span className="font-display text-2xl text-foreground">{rating.average}</span> av 5 ·{" "}
            {rating.total} betyg från våra kunder
          </p>
        </div>
        <img
          src={hero.url}
          alt="Frisörstolar och upplysta speglar i salongen"
          width={340}
          height={510}
          fetchPriority="high"
          className="aspect-[2/3] w-full max-w-sm object-cover md:w-96"
        />
      </section>

      {/* Treatments overview */}
      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1fr] md:gap-16">
            <div>
              <p className={eyebrow}>Vad vi gör</p>
              <h2 className="mt-4 font-display text-4xl leading-tight font-medium sm:text-5xl">
                Behandlingar
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed font-light text-foreground/80">
                Från en snabb luggklippning till en hel hudvårdskur. Hela prislistan finns samlad på
                en sida.
              </p>
              <Link
                to="/behandlingar"
                className="mt-6 inline-block text-[13px] uppercase tracking-[0.16em] underline underline-offset-[6px] hover:text-brand"
              >
                Se hela prislistan
              </Link>
            </div>
            <ul className="border-t border-foreground/25">
              {categories.map((c) => (
                <li key={c.id} className="border-b border-foreground/25">
                  <Link
                    to="/behandlingar"
                    hash={c.id}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-4"
                  >
                    <span className="font-display text-2xl transition-colors group-hover:text-brand sm:text-[1.7rem]">
                      {c.title}
                    </span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {c.services.length} {c.services.length === 1 ? "tjänst" : "tjänster"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Campaigns */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_0.7fr] md:gap-16">
          <div>
            <p className={eyebrow}>Kampanj till {CAMPAIGN_UNTIL}</p>
            <h2 className="mt-4 font-display text-4xl leading-tight font-medium sm:text-5xl">
              Halva priset på hudvård
            </h2>
            <ul className="mt-8 border-t border-border">
              {campaigns.map((s) => (
                <ServiceRow key={s.name} service={s} />
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start md:grid-cols-1 md:gap-6">
            <img
              src={skin.url}
              alt="Ansiktsbehandling i behandlingsrummet"
              width={1152}
              height={1440}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <img
              src={nails.url}
              alt="Manikyr vid nagelbordet"
              width={1152}
              height={1440}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover md:hidden"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="border-y border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:items-center md:gap-16 md:py-20">
          <img
            src={salon.url}
            alt="Salongens lounge, reception och frisörplatser"
            width={680}
            height={454}
            loading="lazy"
            className="aspect-[3/2] w-full object-cover"
          />
          <div>
            <p className={eyebrow}>Om salongen</p>
            <h2 className="mt-4 font-display text-4xl leading-tight font-medium sm:text-5xl">
              En salong, sju behandlare
            </h2>
            <p className="mt-5 leading-relaxed font-light text-foreground/80">
              Hos oss arbetar frisörer, hudterapeuter, laserterapeuter och nagelteknolog sida vid
              sida. Det gör att du kan klippa dig, göra en ansiktsbehandling och fixa naglarna vid
              samma besök.
            </p>
            <p className="mt-4 leading-relaxed font-light text-foreground/80">
              Är du osäker på vad som passar dig? Boka en kostnadsfri konsultation för hår, hud
              eller laser så går vi igenom det tillsammans.
            </p>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section id="personal" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-14 sm:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-16">
          <div>
            <p className={eyebrow}>Personal</p>
            <h2 className="mt-4 font-display text-4xl leading-tight font-medium sm:text-5xl">
              Vi som tar hand om dig
            </h2>
            <ul className="mt-10 grid gap-x-10 border-t border-border sm:grid-cols-2">
              {staff.map((s) => (
                <li key={s.name} className="flex items-center gap-5 border-b border-border py-5">
                  <span
                    aria-hidden="true"
                    className="flex size-14 shrink-0 items-center justify-center rounded-full border border-foreground/30 font-display text-2xl"
                  >
                    {s.name.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-2xl leading-tight">{s.name}</p>
                    <p className="text-sm text-muted-foreground">{s.role}</p>
                    {s.ratings > 0 && (
                      <p className="mt-0.5 text-xs text-muted-foreground">{s.ratings} betyg</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={reception.url}
            alt="Två ur personalen bakom receptionsdisken"
            width={340}
            height={510}
            loading="lazy"
            className="aspect-[2/3] w-full max-w-[17rem] self-start object-cover"
          />
        </div>
      </section>

      {/* Reviews */}
      <section id="omdomen" className="scroll-mt-8 border-y border-border bg-secondary/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[0.6fr_1fr] md:gap-16 md:py-20">
          <div>
            <p className={eyebrow}>Omdömen</p>
            <p className="mt-4 font-display text-7xl leading-none font-medium">
              {rating.average}
              <span className="text-3xl text-muted-foreground"> av 5</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">Baserat på {rating.total} betyg</p>
            <ul className="mt-7 max-w-xs space-y-2">
              {rating.spread.map((r) => (
                <li
                  key={r.stars}
                  className="grid grid-cols-[1rem_1fr_2rem] items-center gap-3 text-xs tabular-nums"
                >
                  <span>{r.stars}</span>
                  <span className="h-px bg-foreground/15">
                    <span
                      className="block h-[3px] -translate-y-px bg-foreground"
                      style={{ width: `${(r.count / maxCount) * 100}%` }}
                    />
                  </span>
                  <span className="text-right text-muted-foreground">{r.count}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="space-y-10">
            {reviews.map((r) => (
              <li key={r.initials}>
                <blockquote className="font-display text-2xl leading-snug sm:text-[1.7rem]">
                  ”{r.text}”
                </blockquote>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {r.initials} · till {r.to}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visit */}
      <section id="hitta-hit" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <div>
            <p className={eyebrow}>Hitta hit</p>
            <address className="mt-4 font-display text-4xl leading-tight font-medium not-italic sm:text-5xl">
              {address.street}
              <br />
              {address.postal}
            </address>
            <a
              href={address.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block text-[13px] uppercase tracking-[0.16em] underline underline-offset-[6px] hover:text-brand"
            >
              Öppna i Google Maps
            </a>
          </div>
          <div className="md:text-right">
            <p className="max-w-sm leading-relaxed font-light text-foreground/80 md:ml-auto">
              Välj behandling och önskad dag så återkommer vi för att bekräfta din tid.
            </p>
            <Link to="/boka" className={`${primaryBtn} mt-6`}>
              Skicka bokningsförfrågan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
