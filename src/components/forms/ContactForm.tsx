"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/forms/validation";
import type { ContactFormLabels } from "@/types";
import { errorMessage } from "./errorMessage";
import { ConsentField, controlClass, controlSurface, Field, fieldAria, FormAlert, FormSuccess, HoneypotField, SubmitButton } from "./FormFields";
import { useValidatedForm } from "./useValidatedForm";

const initialValues: ContactInput = { name: "", email: "", phone: "", subject: "", message: "", consent: false };
const fieldOrder: (keyof ContactInput)[] = ["name", "email", "phone", "subject", "message", "consent"];

interface ContactFormProps {
  labels: ContactFormLabels;
  successMessage?: string;
  /** id of the heading that names the form */
  labelledBy?: string;
}

export function ContactForm({ labels, successMessage, labelledBy }: ContactFormProps) {
  const { values, errors, status, setValue, validateField, fieldId, onSubmit, retry, honeypot, setHoneypot } = useValidatedForm({
    schema: contactSchema,
    endpoint: "/api/contact",
    initialValues,
    fieldOrder,
    idPrefix: "contact",
    trackAs: "contact",
  });

  if (status === "success") return <FormSuccess title={labels.successTitle} message={successMessage} />;

  const error = (field: keyof ContactInput) => errorMessage(errors[field], labels);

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

      <Field id={fieldId("phone")} label={labels.phoneLabel} error={error("phone")}>
        <Input
          {...fieldAria(fieldId("phone"), undefined, error("phone"))}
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

      <Field id={fieldId("subject")} label={labels.subjectLabel} error={error("subject")}>
        <Input
          {...fieldAria(fieldId("subject"), undefined, error("subject"))}
          className={controlClass}
          placeholder={labels.subjectPlaceholder}
          value={values.subject}
          onChange={(e) => setValue("subject", e.target.value)}
          onBlur={() => validateField("subject")}
        />
      </Field>

      <Field id={fieldId("message")} label={labels.messageLabel} error={error("message")} className="sm:col-span-2">
        <Textarea
          {...fieldAria(fieldId("message"), undefined, error("message"))}
          className={cn("min-h-36 text-base md:text-base", controlSurface)}
          rows={5}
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

      <div className="pt-1 sm:col-span-2">
        <SubmitButton submitting={status === "submitting"} label={labels.submitLabel} submittingLabel={labels.submittingLabel} />
      </div>
    </form>
  );
}
