"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { demoSchema, type DemoInput } from "@/lib/forms/validation";
import type { DemoFormLabels } from "@/types";
import { errorMessage } from "./errorMessage";
import {
  ChipGroup,
  ConsentField,
  controlClass,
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
  phone: "",
  email: "",
  platform: "",
  orders: "",
  carriers: [],
  message: "",
  consent: false,
};

const fieldOrder: (keyof DemoInput)[] = ["name", "company", "phone", "email", "platform", "orders", "carriers", "message", "consent"];

interface DemoFormProps {
  labels: DemoFormLabels;
  /** id of the page heading that names the form */
  labelledBy: string;
}

export function DemoForm({ labels, labelledBy }: DemoFormProps) {
  const { values, errors, status, setValue, fieldId, onSubmit, retry, honeypot, setHoneypot } = useValidatedForm({
    schema: demoSchema,
    endpoint: "/api/demo",
    initialValues,
    fieldOrder,
    idPrefix: "demo",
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
      />

      <SelectField
        id={fieldId("orders")}
        label={labels.ordersLabel}
        error={error("orders")}
        placeholder={labels.selectPlaceholder}
        options={labels.ordersOptions ?? []}
        value={values.orders}
        onChange={(value) => setValue("orders", value)}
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
          className="min-h-28 text-base md:text-base"
          rows={4}
          placeholder={labels.messagePlaceholder}
          value={values.message}
          onChange={(e) => setValue("message", e.target.value)}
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

      <div className="pt-1 sm:col-span-2">
        <SubmitButton submitting={status === "submitting"} label={labels.submitLabel} submittingLabel={labels.submittingLabel} />
      </div>
    </form>
  );
}
