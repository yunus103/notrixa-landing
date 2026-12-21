"use client";

import { useRef, useState, type FormEvent } from "react";
import type { z } from "zod";
import { HONEYPOT_FIELD, toFieldErrors, type FieldErrors } from "@/lib/forms/validation";
import { submissionMeta, trackForm } from "@/lib/tracking/client";
import { META_FIELD, type FormName } from "@/lib/tracking/schema";

export type SubmitStatus = "idle" | "submitting" | "success" | "error" | "rateLimited";

interface Options<T extends Record<string, unknown>> {
  schema: z.ZodType<unknown, T>;
  endpoint: string;
  initialValues: T;
  /** DOM order of the fields; the first invalid one gets focus. */
  fieldOrder: (keyof T & string)[];
  /** Prefix of the field ids: `${idPrefix}-${field}`. */
  idPrefix: string;
  /** Sent with the visible fields but never edited in the form (e.g. data carried over from another page). */
  extraValues?: Partial<T>;
  /** Form name in the visitor analytics funnel. */
  trackAs: FormName;
}

const isFilled = (value: unknown) => (Array.isArray(value) ? value.length > 0 : typeof value === "string" ? value.trim() !== "" : value === true);

export function useValidatedForm<T extends Record<string, unknown>>({ schema, endpoint, initialValues, fieldOrder, idPrefix, extraValues, trackAs }: Options<T>) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors<T>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [honeypot, setHoneypot] = useState("");
  // Fields the visitor has edited; only these are validated on blur, so tabbing through an empty form stays quiet.
  const touched = useRef(new Set<string>());
  // Funnel: which fields this form view reached. Only field names are reported, never values.
  const [attemptId] = useState(() => crypto.randomUUID());
  const filled = useRef(new Set<string>());

  const fieldId = (field: keyof T & string) => `${idPrefix}-${field}`;

  function setValue<K extends keyof T & string>(field: K, value: T[K]) {
    if (touched.current.size === 0) trackForm("form_start", trackAs, attemptId);
    touched.current.add(field);
    if (isFilled(value) && !filled.current.has(field)) {
      filled.current.add(field);
      trackForm("form_field", trackAs, attemptId, field);
    }
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  function validateField(field: keyof T & string) {
    if (!touched.current.has(field)) return;
    const parsed = schema.safeParse({ ...values, ...extraValues });
    const error = parsed.success ? undefined : (toFieldErrors(parsed.error) as FieldErrors<T>)[field];
    setErrors((prev) => (prev[field] === error ? prev : { ...prev, [field]: error }));
  }

  function showErrors(next: FieldErrors<T>) {
    setErrors(next);
    const first = fieldOrder.find((field) => next[field]);
    if (first) document.getElementById(fieldId(first))?.focus();
  }

  async function submit() {
    const parsed = schema.safeParse({ ...values, ...extraValues });
    if (!parsed.success) {
      showErrors(toFieldErrors(parsed.error) as FieldErrors<T>);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...(parsed.data as object), [HONEYPOT_FIELD]: honeypot, [META_FIELD]: submissionMeta(attemptId) }),
      });
      if (res.ok) {
        trackForm("form_submit", trackAs, attemptId);
        return setStatus("success");
      }
      if (res.status === 429) return setStatus("rateLimited");

      const data: unknown = await res.json().catch(() => null);
      if (res.status === 400 && data && typeof data === "object" && "fields" in data && data.fields && typeof data.fields === "object") {
        setStatus("idle");
        showErrors(data.fields as FieldErrors<T>);
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "submitting") void submit();
  }

  return { values, errors, status, setValue, validateField, fieldId, onSubmit, retry: submit, honeypot, setHoneypot };
}
