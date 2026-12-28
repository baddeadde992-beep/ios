import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { bookingSchema, TIME_OPTIONS, type BookingInput } from "@/lib/booking-schema";
import { address, categories, isServiceName, staff } from "@/lib/salon";

const title = "Boka tid – Osélia Hair & Beauty";
const description =
  "Skicka en bokningsförfrågan till Osélia Hair & Beauty i Kristianstad. Välj behandling, behandlare och önskad dag.";

export const Route = createFileRoute("/boka")({
  validateSearch: (search: Record<string, unknown>): { tjanst?: string } => {
    const value = search["tjanst"];
    return typeof value === "string" && value !== "" ? { tjanst: value } : {};
  },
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
  component: Booking,
});

const NO_STAFF = "Ingen särskild";
type Errors = Partial<Record<keyof BookingInput, string>>;

function Booking() {
  const { tjanst } = Route.useSearch();
  const [form, setForm] = useState<BookingInput>({
    service: tjanst !== undefined && isServiceName(tjanst) ? tjanst : "",
    staff: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<BookingInput | null>(null);

  const set = (key: keyof BookingInput, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const { [key]: _cleared, ...rest } = prev;
      return rest;
    });
  };

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = bookingSchema.safeParse(form);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in form) {
          next[key as keyof BookingInput] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(result.data);
    window.scrollTo({ top: 0 });
  }

  if (sent) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 sm:px-8 md:py-24">
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
          Förfrågan skickad
        </p>
        <h1 className="mt-4 font-display text-5xl leading-tight font-medium">
          Tack, {sent.name.split(" ")[0]}.
        </h1>
        <p className="mt-5 leading-relaxed font-light text-foreground/80">
          Vi har tagit emot din förfrågan och återkommer på {sent.phone} för att bekräfta tiden.
        </p>
        <dl className="mt-10 border-t border-border text-sm">
          {[
            ["Tjänst", sent.service],
            ["Behandlare", sent.staff || NO_STAFF],
            ["Önskad dag", sent.date || "Ingen angiven"],
            ["Önskad tid", sent.time || "Ingen angiven"],
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-[8rem_minmax(0,1fr)] border-b border-border py-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link
          to="/"
          className="mt-10 inline-block text-[13px] uppercase tracking-[0.16em] underline underline-offset-[6px] hover:text-brand"
        >
          Till startsidan
        </Link>
      </div>
    );
  }

  const fieldClass = "h-11 rounded-none border-input bg-card text-base shadow-none md:text-base";
  const labelClass = "text-[11px] uppercase tracking-[0.2em] text-muted-foreground";
  const error = (key: keyof BookingInput) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 md:grid-cols-[0.7fr_1fr] md:gap-20 md:py-16">
      <div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Boka tid</p>
        <h1 className="mt-4 font-display text-5xl leading-tight font-medium sm:text-6xl">
          Bokningsförfrågan
        </h1>
        <p className="mt-5 max-w-sm leading-relaxed font-light text-foreground/80">
          Välj behandling och när du helst vill komma. Vi återkommer för att bekräfta din tid.
        </p>
        <div className="mt-10 border-t border-border pt-6 text-sm leading-relaxed">
          <p className="mb-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Salongen
          </p>
          <p>{address.street}</p>
          <p>{address.postal}</p>
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-6">
        <div>
          <Label htmlFor="service" className={labelClass}>
            Tjänst
          </Label>
          <Select value={form.service} onValueChange={(v) => set("service", v)}>
            <SelectTrigger id="service" className={`${fieldClass} mt-2 w-full`}>
              <SelectValue placeholder="Välj tjänst" />
            </SelectTrigger>
            <SelectContent className="max-h-80 rounded-none">
              {categories.map((c) => (
                <SelectGroup key={c.id}>
                  <SelectLabel className="font-display text-base">{c.title}</SelectLabel>
                  {c.services.map((s) => (
                    <SelectItem key={s.name} value={s.name}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
          {error("service")}
        </div>

        <div>
          <Label htmlFor="staff" className={labelClass}>
            Behandlare
          </Label>
          <Select
            value={form.staff === "" ? NO_STAFF : form.staff}
            onValueChange={(v) => set("staff", v === NO_STAFF ? "" : v)}
          >
            <SelectTrigger id="staff" className={`${fieldClass} mt-2 w-full`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              <SelectItem value={NO_STAFF}>{NO_STAFF}</SelectItem>
              {staff.map((s) => (
                <SelectItem key={s.name} value={s.name}>
                  {s.name} – {s.role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {error("staff")}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <Label htmlFor="date" className={labelClass}>
              Önskad dag
            </Label>
            <Input
              id="date"
              type="date"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
              className={`${fieldClass} mt-2`}
            />
            {error("date")}
          </div>
          <div>
            <Label htmlFor="time" className={labelClass}>
              Önskad tid
            </Label>
            <Select
              value={form.time === "" ? "Spelar ingen roll" : form.time}
              onValueChange={(v) => set("time", v)}
            >
              <SelectTrigger id="time" className={`${fieldClass} mt-2 w-full`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                {TIME_OPTIONS.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <Label htmlFor="name" className={labelClass}>
              Namn
            </Label>
            <Input
              id="name"
              autoComplete="name"
              maxLength={100}
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className={`${fieldClass} mt-2`}
            />
            {error("name")}
          </div>
          <div>
            <Label htmlFor="phone" className={labelClass}>
              Telefon
            </Label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              maxLength={20}
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              className={`${fieldClass} mt-2`}
            />
            {error("phone")}
          </div>
        </div>

        <div>
          <Label htmlFor="email" className={labelClass}>
            E-post (valfritt)
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={`${fieldClass} mt-2`}
          />
          {error("email")}
        </div>

        <div>
          <Label htmlFor="message" className={labelClass}>
            Meddelande (valfritt)
          </Label>
          <Textarea
            id="message"
            rows={4}
            maxLength={1000}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className="mt-2 rounded-none border-input bg-card text-base shadow-none md:text-base"
          />
          {error("message")}
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer bg-primary px-7 py-4 text-[13px] uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-brand sm:w-auto"
        >
          Skicka förfrågan
        </button>
      </form>
    </div>
  );
}
