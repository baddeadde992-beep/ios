import { z } from "zod";

import { isServiceName, staffNames } from "./salon";

export const TIME_OPTIONS = ["Förmiddag", "Eftermiddag", "Spelar ingen roll"];

export const bookingSchema = z.object({
  service: z.string().refine(isServiceName, "Välj en tjänst"),
  staff: z
    .string()
    .refine((v) => v === "" || staffNames.includes(v), "Välj en behandlare i listan"),
  date: z.string().refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Ogiltigt datum"),
  time: z.string().refine((v) => v === "" || TIME_OPTIONS.includes(v), "Ogiltig tid"),
  name: z.string().trim().min(2, "Fyll i ditt namn").max(100, "Namnet är för långt"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-\s]{6,20}$/, "Fyll i ett giltigt telefonnummer"),
  email: z
    .string()
    .trim()
    .max(255, "E-postadressen är för lång")
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Ogiltig e-postadress"),
  message: z.string().trim().max(1000, "Meddelandet får vara högst 1000 tecken"),
});

export type BookingInput = z.infer<typeof bookingSchema>;
