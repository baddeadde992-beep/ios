export type Service = {
  name: string;
  min: number;
  price?: number;
  from?: boolean;
  /** Ordinary price when the service has a campaign price. */
  was?: number;
};

export type Category = { id: string; title: string; services: Service[] };

const p = (name: string, min: number, price: number): Service => ({ name, min, price });
const f = (name: string, min: number, price: number): Service => ({ name, min, price, from: true });
const k = (name: string, min: number, was: number, price: number): Service => ({
  name,
  min,
  price,
  was,
});
const n = (name: string, min: number): Service => ({ name, min });

export const CAMPAIGN_UNTIL = "31 dec";

export const categories: Category[] = [
  {
    id: "hudvard",
    title: "Hudvård",
    services: [
      n("Konsultation", 15),
      k("Diamond peel", 30, 699, 350),
      k("Hydrofacial", 60, 999, 500),
      k("Ultrasonic (ultraljud)", 40, 799, 400),
      k("Radiofrekvens (RF)", 60, 899, 450),
      k("Glow Cleanse", 60, 1499, 750),
      p("Firm & Tone", 80, 1499),
      k("Hydra Boost", 90, 1599, 800),
      k("Ultimate Glow", 120, 1999, 1000),
      p("RF Bronze – 3 behandlingar (spara 298:-)", 60, 2697),
      p("RF Silver – 5 behandlingar (spara 596:-)", 60, 2899),
      p("RF Gold – 8 behandlingar (spara 1193:-)", 60, 5999),
      k("Premium Skin", 150, 2699, 1350),
    ],
  },
  {
    id: "frisor",
    title: "Frisörbehandlingar",
    services: [
      p("Toppklippning", 30, 250),
      n("Konsultation Hår", 15),
      f("Damklippning – kort hår", 60, 495),
      f("Damklippning – långt hår", 75, 645),
      p("Damklippning med maskin", 60, 450),
      p("Pensionärsklippning", 45, 350),
      p("Brynplock", 20, 100),
      p("Ungdomsklippning", 50, 399),
      p("Barnklippning", 60, 299),
      p("Luggklippning", 15, 170),
      f("Folieslingor – kort hår (till öronen)", 120, 1199),
      f("Folieslingor – mellanlångt hår (till axlarna)", 180, 1399),
      f("Folieslingor – långt hår (förbi axlarna)", 240, 1999),
      f("Touch up slingor", 120, 899),
      p("Färga utväxt", 120, 750),
      f("Hel färg – kort hår (till öronen)", 120, 999),
      f("Hel färg – mellanlångt hår (till axlarna)", 160, 1329),
      f("Hel färg – långt hår (förbi axlarna)", 180, 1650),
      f("Kreativ färg – kort hår (till öronen)", 150, 1250),
      f("Kreativ färg – mellanlångt hår (till axlarna)", 210, 1750),
      f("Kreativ färg – långt hår (förbi axlarna)", 240, 1950),
      f("Balayage", 240, 2650),
      p("Toning/nyansering – kort hår", 40, 549),
      p("Toning/nyansering – långt hår", 50, 749),
      f("Lyxtvätt med hårbehandling och styling", 80, 690),
      f("Hårtvätt & lätt styling", 60, 290),
      f("Feststyling", 120, 750),
      f("Bruduppsättning", 140, 1500),
      p("Färgning av ögonbryn eller fransar", 25, 159),
      p("Färgning av både fransar och bryn", 40, 289),
      p("Permanent – kort hår", 120, 600),
      p("Permanent – mellan hår (till öron)", 120, 1200),
      p("Permanent – långt hår (till axlar)", 180, 1900),
      p("Permanent – extra långt", 180, 2300),
      f("Glitterslingor", 15, 30),
    ],
  },
  {
    id: "laser",
    title: "Alexandrit laser (hårborttagning)",
    services: [
      n("Konsultation Alexandrit Laser", 15),
      p("Armhålor + Brazilian (spara 299:-)", 60, 2149),
      p("Underben + Underarm + Bikini + Armhålor (spara 434:-)", 120, 2299),
      p("Hela ben + Underarm + Brazilian + Armhålor (spara 1147:-)", 230, 4199),
      p("Underben + Underarm + Brazilian + Armhålor (spara 843:-)", 200, 3599),
      n("Gulderbjudande efter 5 behandlingar", 15),
      p("Helkropp", 180, 4995),
      p("Hårborttagning – Läpp", 20, 599),
      p("Hårborttagning – Armhålor", 20, 649),
      p("Hårborttagning – Bikini", 30, 999),
      p("Hårborttagning – Brazilian", 50, 1799),
      p("Hårborttagning – Armar (halva)", 45, 999),
      p("Hårborttagning – Hela armar", 60, 1899),
      p("Hårborttagning – Underben", 50, 995),
      p("Hårborttagning – Hela ben", 90, 1899),
      p("Hårborttagning – Lår", 60, 1295),
      p("Hårborttagning – Magsträng", 15, 599),
      p("Hårborttagning – Mage", 40, 1299),
      p("Hårborttagning – Axlar", 25, 799),
      p("Hårborttagning – Bröst + Mage", 60, 1999),
      p("Hårborttagning – Bröstvårta", 15, 599),
      p("Hårborttagning – Rumpa (intim)", 60, 599),
      p("Hårborttagning – Rumpa (skinkor)", 50, 1199),
      p("Hårborttagning – Hela ansiktet", 60, 799),
      p("Hårborttagning – Fötter", 20, 599),
      p("Hårborttagning – Hals", 30, 899),
      p("Hårborttagning – Händer", 20, 799),
      p("Hårborttagning – Nacke", 20, 699),
      p("Hårborttagning – Rygg (halva)", 35, 1199),
      p("Hårborttagning – Rygg (hela)", 60, 1999),
    ],
  },
  {
    id: "naglar",
    title: "Naglar",
    services: [
      f("Geléförlängning Design", 90, 590),
      p("Geléförlängning Naturella", 90, 480),
      f("Påfyllning Design", 90, 500),
      f("Påfyllning Naturell", 90, 420),
      p("Manikyr (utan gellack)", 50, 300),
      f("Manikyr Gellack (utan förlängning)", 70, 450),
      p("Mor & dotter-manikyr", 80, 350),
      p("Barnmanikyr (8–13 år)", 30, 50),
      f("Påfyllning gellack", 60, 350),
      p("Borttagning gellack", 30, 200),
      p("Borttagning gelénaglar", 45, 250),
      p("Nagelreparation", 15, 60),
    ],
  },
  {
    id: "massage",
    title: "Massage",
    services: [p("Avslappningsmassage", 40, 650), p("Nack- och axelmassage", 30, 599)],
  },
  {
    id: "herr",
    title: "Herrklippning",
    services: [p("Skäggtrimning", 20, 199)],
  },
  {
    id: "laser-man",
    title: "Hårborttagning till män",
    services: [
      p("Skägglinje & nacke", 30, 1299),
      p("Rygg & axlar", 50, 2199),
      p("Bröst & mage", 80, 2399),
      p("Armhålor (män)", 15, 749),
      p("Skägglinje & kinder", 30, 799),
      p("Komplett överkropp", 180, 4995),
    ],
  },
];

export const campaigns: Service[] = categories.flatMap((c) =>
  c.services.filter((s) => s.was !== undefined),
);

export const serviceNames: string[] = categories.flatMap((c) => c.services.map((s) => s.name));

export function isServiceName(value: string): boolean {
  return serviceNames.includes(value);
}

export const staff = [
  { name: "Alexandra", role: "Certifierad laserterapeut & ansiktsbehandlare", ratings: 15 },
  { name: "Maya", role: "Laserterapeut", ratings: 5 },
  { name: "Aya", role: "Frisör", ratings: 23 },
  { name: "Cecilia", role: "Frisör", ratings: 22 },
  { name: "Lana", role: "Nagelteknolog", ratings: 22 },
  { name: "Sana", role: "Ansiktsbehandlare", ratings: 0 },
  { name: "Wasim", role: "Laserterapeut", ratings: 0 },
];

export const staffNames: string[] = staff.map((s) => s.name);

export const rating = {
  average: "4,8",
  total: 91,
  spread: [
    { stars: 5, count: 80 },
    { stars: 4, count: 7 },
    { stars: 3, count: 2 },
    { stars: 2, count: 1 },
    { stars: 1, count: 1 },
  ],
};

export const reviews = [
  {
    initials: "NH",
    to: "Cecilia",
    text: "Har varit på denna salongen nu två gånger för både hudbehandlingar hos Sana samt hårklippning hos Cecilia. Båda två var superprofessionella och duktiga. Sana lyssnade på vilket resultat man ville ha och rekommenderade behandlingar utifrån det och såg till att man var överens. Cecilia var väldigt lyhörd och pedagogisk och förklarade vad som passar olika typer av hår och hur jag når det resultat jag ville ha. Slutsatsen var en nöjd kund och en underbar avkopplande upplevelse. Rekommenderar, dessutom rimliga priser.",
  },
  {
    initials: "VG",
    to: "Alexandra",
    text: "Alexandra var professionell och supertrevlig! Stället känns fräscht och lyxigt! Rekommenderar!",
  },
  {
    initials: "LP",
    to: "Lana",
    text: "Mycket trevlig och noggrann, rekommenderar verkligen.",
  },
];

export const address = {
  street: "Cardellsgatan 19",
  postal: "291 31 Kristianstad",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cardellsgatan+19%2C+291+31+Kristianstad",
};

/** "1499" -> "1 499 kr" with a non-breaking space, identical on server and browser. */
export function formatKr(value: number): string {
  return `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0kr`;
}
