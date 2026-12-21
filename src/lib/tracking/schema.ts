import { z } from "zod";

// Shapes the browser sends to /api/t and with form submissions. The panel's
// /api/landing/ingest contract is a superset (it adds dailyId, country, at).

export const FORM_NAMES = ["demo", "contact"] as const;
export type FormName = (typeof FORM_NAMES)[number];

const short = (max: number) => z.string().trim().max(max);

export const utmSchema = z
  .object({
    source: short(150).optional(),
    medium: short(150).optional(),
    campaign: short(150).optional(),
    term: short(150).optional(),
    content: short(150).optional(),
  })
  .nullable()
  .optional();

const id = z.uuid().nullable().optional();
const path = z.string().startsWith("/").max(300);
// Any absolute URL (app referrers such as android-app:// included); a malformed one is dropped, not the event.
const referrer = z.url().max(500).nullable().optional().catch(null);

export const entrySchema = z.object({ path, referrer, utm: utmSchema });
export type Entry = z.infer<typeof entrySchema>;

export const clientEventSchema = z.object({
  type: z.enum(["pageview", "form_start", "form_field", "form_submit"]),
  path,
  entry: z.boolean().optional(),
  referrer,
  utm: utmSchema,
  visitorId: id,
  sessionId: id,
  attemptId: id,
  form: z.enum(FORM_NAMES).nullable().optional(),
  // A field name only: values of forms are never tracked.
  field: z.string().regex(/^[a-zA-Z]{1,40}$/).nullable().optional(),
  device: z.enum(["mobile", "tablet", "desktop"]).nullable().optional(),
});
export type ClientEvent = z.infer<typeof clientEventSchema>;

export const clientBatchSchema = z.object({ events: z.array(clientEventSchema).min(1).max(20) });

/** Sent next to the visible fields of a form submission (key `_meta`). */
export const submissionMetaSchema = z.object({
  attemptId: id,
  visitorId: id,
  sessionId: id,
  entry: entrySchema.nullable().optional(),
  device: clientEventSchema.shape.device,
});
export type SubmissionMeta = z.infer<typeof submissionMetaSchema>;

export const META_FIELD = "_meta";
