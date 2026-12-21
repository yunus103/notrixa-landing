"use client";

import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { demoSchema, type DemoInput } from "@/lib/forms/validation";
import type { DemoFormLabels } from "@/types";
import { useCalcResult } from "@/components/demo/useCalcResult";
import { errorMessage } from "./errorMessage";
import {
  ChipGroup,
  ConsentField,
  controlClass,
  controlSurface,
  Field,
  fieldAria,
  FormAlert,
  FormSuccess,
  HoneypotField,
  SelectField,
  SubmitButton,
} from "./FormFields";
import { useValidatedForm } from "./useValidatedForm";

const initialValues: DemoInput = {
  name: "",
  company: "",
  storeUrl: "",
  phone: "",
  email: "",
  platform: "",
  orders: "",
  carriers: [],
  message: "",
  consent: false,
};

const fieldOrder: (keyof DemoInput)[] = ["name", "company", "storeUrl", "phone", "email", "platform", "orders", "carriers", "message", "consent"];

interface DemoFormProps {
  labels: DemoFormLabels;
  /** id of the page heading that names the form */
  labelledBy: string;
  /** Short note next to the submit button, e.g. how fast the team replies. */
  responseNote?: string;
}

export function DemoForm({ labels, labelledBy, responseNote }: DemoFormProps) {
  // The homepage calculator result travels with the request so the team sees the visitor's numbers.
  const calc = useCalcResult() ?? undefined;
  const { values, errors, status, setValue, validateField, fieldId, onSubmit, retry, honeypot, setHoneypot } = useValidatedForm({
    schema: demoSchema,
    endpoint: "/api/demo",
    initialValues,
    fieldOrder,
    idPrefix: "demo",
    trackAs: "demo",
    extraValues: { calc },
  });

  if (status === "success") return <FormSuccess title={labels.successTitle} message={labels.successMessage} />;

  const error = (field: keyof DemoInput) => errorMessage(errors[field], labels);

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby={labelledBy} className="relative grid gap-x-4 gap-y-5 sm:grid-cols-2">
      <HoneypotField value={honeypot} onChange={setHoneypot} />

      <Field id={fieldId("name")} label={labels.nameLabel} error={error("name")}>
        <Input
          {...fieldAria(fieldId("name"), undefined, error("name"))}
          className={controlClass}
          autoComplete="name"
          placeholder={labels.namePlaceholder}
          value={values.name}
          onChange={(e) => setValue("name", e.target.value)}
          onBlur={() => validateField("name")}
        />
      </Field>

      <Field id={fieldId("company")} label={labels.companyLabel} error={error("company")}>
        <Input
          {...fieldAria(fieldId("company"), undefined, error("company"))}
          className={controlClass}
          autoComplete="organization"
          placeholder={labels.companyPlaceholder}
          value={values.company}
          onChange={(e) => setValue("company", e.target.value)}
          onBlur={() => validateField("company")}
        />
      </Field>

      <Field id={fieldId("storeUrl")} label={labels.storeUrlLabel} error={error("storeUrl")} className="sm:col-span-2">
        <Input
          {...fieldAria(fieldId("storeUrl"), undefined, error("storeUrl"))}
          className={controlClass}
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={labels.storeUrlPlaceholder}
          value={values.storeUrl}
          onChange={(e) => setValue("storeUrl", e.target.value)}
          onBlur={() => validateField("storeUrl")}
        />
      </Field>

      <Field id={fieldId("phone")} label={labels.phoneLabel} hint={labels.phoneHint} error={error("phone")}>
        <Input
          {...fieldAria(fieldId("phone"), labels.phoneHint, error("phone"))}
          className={controlClass}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={labels.phonePlaceholder}
          value={values.phone}
          onChange={(e) => setValue("phone", e.target.value)}
          onBlur={() => validateField("phone")}
        />
      </Field>

      <Field id={fieldId("email")} label={labels.emailLabel} error={error("email")}>
        <Input
          {...fieldAria(fieldId("email"), undefined, error("email"))}
          className={controlClass}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={labels.emailPlaceholder}
          value={values.email}
          onChange={(e) => setValue("email", e.target.value)}
          onBlur={() => validateField("email")}
        />
      </Field>

      <SelectField
        id={fieldId("platform")}
        label={labels.platformLabel}
        error={error("platform")}
        placeholder={labels.selectPlaceholder}
        options={labels.platformOptions ?? []}
        value={values.platform}
        onChange={(value) => setValue("platform", value)}
        onBlur={() => validateField("platform")}
      />

      <SelectField
        id={fieldId("orders")}
        label={labels.ordersLabel}
        error={error("orders")}
        placeholder={labels.selectPlaceholder}
        options={labels.ordersOptions ?? []}
        value={values.orders}
        onChange={(value) => setValue("orders", value)}
        onBlur={() => validateField("orders")}
      />

      <ChipGroup
        id={fieldId("carriers")}
        className="sm:col-span-2"
        label={labels.carrierLabel}
        hint={labels.carrierHint}
        error={error("carriers")}
        options={labels.carrierOptions ?? []}
        value={values.carriers}
        onChange={(value) => setValue("carriers", value)}
      />

      <Field id={fieldId("message")} label={labels.messageLabel} error={error("message")} className="sm:col-span-2">
        <Textarea
          {...fieldAria(fieldId("message"), undefined, error("message"))}
          className={cn("min-h-28 text-base md:text-base", controlSurface)}
          rows={4}
          placeholder={labels.messagePlaceholder}
          value={values.message}
          onChange={(e) => setValue("message", e.target.value)}
          onBlur={() => validateField("message")}
        />
      </Field>

      <div className="sm:col-span-2">
        <ConsentField
          id={fieldId("consent")}
          text={labels.consentText}
          link={labels.consentLink}
          checked={values.consent}
          error={error("consent")}
          onChange={(checked) => setValue("consent", checked)}
        />
      </div>

      {(status === "error" || status === "rateLimited") && (
        <div className="sm:col-span-2">
          {status === "error" ? (
            <FormAlert message={labels.errorMessage} retryLabel={labels.retryLabel} onRetry={retry} />
          ) : (
            <FormAlert message={labels.rateLimitMessage} />
          )}
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center sm:gap-5">
        <SubmitButton submitting={status === "submitting"} label={labels.submitLabel} submittingLabel={labels.submittingLabel} />
        {responseNote && (
          <p className="flex items-start gap-2 text-[13px] leading-snug text-fg-muted sm:items-center">
            <Clock aria-hidden className="mt-px size-3.5 shrink-0 text-fg-faint sm:mt-0" />
            {responseNote}
          </p>
        )}
      </div>
    </form>
  );
}
