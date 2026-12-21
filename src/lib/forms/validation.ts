// Shared by the form components (client validation) and the API routes (server validation).
// Issue messages are codes, not text: the visible messages come from Sanity.
import { z } from "zod";

export const ERROR_CODES = ["required", "select", "email", "phone", "tooShort", "tooLong", "consent"] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];
export type FieldErrors<T> = Partial<Record<keyof T & string, ErrorCode>>;

/** Name of the hidden honeypot input; real visitors never fill it. */
export const HONEYPOT_FIELD = "website";

// Turkish numbers: optional +90 / 90 / 0 prefix, then 10 digits starting with an area or mobile code.
const TR_PHONE = /^(?:\+?90|0)?[2-58]\d{9}$/;
const isTrPhone = (value: string) => TR_PHONE.test(value.replace(/[\s().-]/g, ""));

const text = (max: number, min = 1) =>
  z.string().trim().min(1, "required").min(min, "tooShort").max(max, "tooLong");
const optionalText = (max: number) => z.string().trim().max(max, "tooLong");
const choice = () => z.string().trim().min(1, "select").max(80, "tooLong");
const email = () => z.string().trim().min(1, "required").max(254, "tooLong").pipe(z.email("email"));
const consent = () => z.boolean().refine((value) => value, "consent");
const amount = (max: number) => z.number().finite().min(0).max(max);

// Return-cost calculator result the visitor carried over from the homepage (see calc-handoff.ts).
// Bounds are generous ceilings that only reject nonsense, not the calculator's slider limits.
const calcResult = z.object({
  perReturn: amount(100_000),
  monthlyLoss: amount(1_000_000_000),
  yearlyLoss: amount(12_000_000_000),
  monthlyOrders: amount(10_000_000),
  returnRate: amount(100),
});

export const demoSchema = z.object({
  name: text(100, 2),
  company: text(120),
  // Free text ("magazam.com", "https://…"): visitors type it in many forms; sales only needs to find the store.
  // Defaulted so a demo page opened before this field existed can still submit.
  storeUrl: optionalText(200).default(""),
  phone: text(30).refine(isTrPhone, "phone"),
  email: email(),
  platform: choice(),
  orders: choice(),
  carriers: z.array(z.string().trim().min(1).max(80)).max(30, "tooLong"),
  message: optionalText(2000),
  consent: consent(),
  calc: calcResult.optional(),
});

const oneOf = (options: string[]) =>
  z.string().trim().min(1, "select").refine((value) => options.includes(value), "select");

/** Server-side: restricts the choice fields to the option lists editors set in Sanity; empty lists keep the plain check. */
export function demoSchemaWithOptions(options: { platform?: string[]; orders?: string[]; carriers?: string[] }) {
  return demoSchema.extend({
    platform: options.platform?.length ? oneOf(options.platform) : demoSchema.shape.platform,
    orders: options.orders?.length ? oneOf(options.orders) : demoSchema.shape.orders,
    carriers: options.carriers?.length
      ? z.array(oneOf(options.carriers)).max(30, "tooLong")
      : demoSchema.shape.carriers,
  });
}

export const contactSchema = z.object({
  name: text(100, 2),
  email: email(),
  phone: optionalText(30).refine((value) => value === "" || isTrPhone(value), "phone"),
  subject: optionalText(150),
  message: text(3000, 10),
  consent: consent(),
});

export type DemoInput = z.input<typeof demoSchema>;
export type ContactInput = z.input<typeof contactSchema>;

/** First error code per top-level field; unknown issue messages fall back to "required". */
export function toFieldErrors<T>(error: z.ZodError<T>): FieldErrors<T> {
  const result: Record<string, ErrorCode> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field !== "string" || field in result) continue;
    result[field] = (ERROR_CODES as readonly string[]).includes(issue.message) ? (issue.message as ErrorCode) : "required";
  }
  return result as FieldErrors<T>;
}
