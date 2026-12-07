import { Check, ChevronDown, CircleAlert, CircleCheck, Loader2 } from "lucide-react";
import { Station } from "@/components/site/Station";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/site/ButtonLink";
import { HONEYPOT_FIELD } from "@/lib/forms/validation";
import { safeHref } from "@/lib/safe-href";
import type { LinkButton } from "@/types";

// Forms sit on a white sheet: white fields with a visible hairline, 2px corners, ring-token focus.
// Shared by inputs, selects and textareas; merged over the shadcn defaults.
export const controlSurface =
  "rounded-sm border border-line-strong bg-white text-fg hover:border-fg focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 aria-invalid:border-bad";

// 16px text on every control: smaller sizes make iOS Safari zoom in on focus.
export const controlClass = cn("h-12 text-base md:text-base", controlSurface);

const describedBy = (id: string, hint?: string, error?: string) =>
  [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

/** aria props for a control rendered inside <Field>. */
export const fieldAria = (id: string, hint?: string, error?: string) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": describedBy(id, hint, error),
});

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} role="alert" className="flex items-start gap-1.5 text-[13.5px] leading-snug font-medium text-bad">
      <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
      {error}
    </p>
  );
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

export function Field({ id, label, hint, error, className, children }: FieldProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[14.5px] leading-snug font-semibold text-fg">
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-[13px] leading-snug text-fg-faint">
          {hint}
        </p>
      )}
      <FieldError id={id} error={error} />
    </div>
  );
}

interface SelectFieldProps extends Omit<FieldProps, "children"> {
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export function SelectField({ id, label, hint, error, className, value, placeholder, options, onChange, onBlur }: SelectFieldProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} className={className}>
      <div className="relative">
        <select
          {...fieldAria(id, hint, error)}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          className={cn(
            controlClass,
            "w-full appearance-none pr-10 pl-3.5 transition-colors outline-none",
            "aria-invalid:ring-2 aria-invalid:ring-bad/25 [&>option]:bg-white [&>option]:text-fg",
            value ? "text-fg" : "text-fg-faint"
          )}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden strokeWidth={2.5} className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-fg" />
      </div>
    </Field>
  );
}

interface ChipGroupProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  options: string[];
  value: string[];
  onChange: (value: string[]) => void;
  className?: string;
}

/** Multi-select as toggle chips (native checkboxes). The first checkbox carries `id` so it can receive focus. */
export function ChipGroup({ id, label, hint, error, options, value, onChange, className }: ChipGroupProps) {
  const toggle = (option: string, checked: boolean) =>
    onChange(checked ? [...value, option] : value.filter((item) => item !== option));

  return (
    <fieldset className={cn("flex min-w-0 flex-col gap-2", className)} aria-describedby={describedBy(id, hint, error)}>
      <legend className="mb-2 text-[14.5px] leading-snug font-semibold text-fg">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, i) => (
          <label
            key={option}
            className={cn(
              "relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border bg-white px-3.5 text-[15px] font-medium text-fg transition-colors select-none",
              "hover:border-fg",
              // Checked chips print solid, like a filled-in tag: accent fill with the accent's text colour.
              "has-checked:border-accent has-checked:bg-accent has-checked:text-on-accent",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
              error ? "border-bad" : "border-line-strong"
            )}
          >
            <input
              type="checkbox"
              id={i === 0 ? id : undefined}
              className="peer sr-only"
              checked={value.includes(option)}
              onChange={(event) => toggle(option, event.target.checked)}
            />
            <Check aria-hidden strokeWidth={3} className="hidden size-3.5 peer-checked:block" />
            {option}
          </label>
        ))}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="text-[13px] leading-snug text-fg-faint">
          {hint}
        </p>
      )}
      <FieldError id={id} error={error} />
    </fieldset>
  );
}

interface ConsentFieldProps {
  id: string;
  text: string;
  link?: LinkButton;
  checked: boolean;
  error?: string;
  onChange: (checked: boolean) => void;
}

// Links the part of the consent text that matches the link label, or appends the link.
function ConsentText({ text, link }: { text: string; link?: LinkButton }) {
  const href = safeHref(link?.href);
  if (!href || !link?.label) return <>{text}</>;
  const anchor = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-fg underline decoration-fg/45 decoration-[1.5px] underline-offset-[3px] hover:decoration-fg"
    >
      {link.label}
    </a>
  );
  const index = text.indexOf(link.label);
  if (index === -1) return <>{text} {anchor}</>;
  return (
    <>
      {text.slice(0, index)}
      {anchor}
      {text.slice(index + link.label.length)}
    </>
  );
}

export function ConsentField({ id, text, link, checked, error, onChange }: ConsentFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        <span className="relative mt-px grid size-6 shrink-0 place-items-center">
          <input
            type="checkbox"
            {...fieldAria(id, undefined, error)}
            checked={checked}
            onChange={(event) => onChange(event.target.checked)}
            className={cn(
              "peer size-5 cursor-pointer appearance-none rounded-sm border bg-white transition-colors focus-visible:ring-2 focus-visible:ring-ring/40",
              "checked:border-accent checked:bg-accent",
              error ? "border-bad" : "border-line-strong hover:border-fg"
            )}
          />
          <Check aria-hidden strokeWidth={3} className="pointer-events-none absolute hidden size-3.5 text-on-accent peer-checked:block" />
        </span>
        <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-fg-muted">
          <ConsentText text={text} link={link} />
        </label>
      </div>
      <FieldError id={id} error={error} />
    </div>
  );
}

/** Hidden from people and assistive tech; bots that fill every input reveal themselves. */
export function HoneypotField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Website
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}

interface SubmitButtonProps {
  submitting: boolean;
  label: string;
  submittingLabel: string;
}

export function SubmitButton({ submitting, label, submittingLabel }: SubmitButtonProps) {
  return (
    <>
      <button
        type="submit"
        disabled={submitting}
        className={cn(buttonStyles({ variant: "primary", size: "lg" }), "w-full disabled:opacity-80 sm:w-auto sm:min-w-[200px]")}
      >
        {submitting && <Loader2 aria-hidden className="size-4 motion-safe:animate-spin" />}
        {submitting ? submittingLabel : label}
      </button>
      <span role="status" className="sr-only">
        {submitting ? submittingLabel : ""}
      </span>
    </>
  );
}

interface FormAlertProps {
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
}

export function FormAlert({ message, retryLabel, onRetry }: FormAlertProps) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-sm border border-bad bg-bad-soft p-4 text-sm leading-relaxed text-fg sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="flex items-start gap-2">
        <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-bad" />
        {message}
      </p>
      {onRetry && retryLabel && (
        <button type="button" onClick={onRetry} className={cn(buttonStyles({ variant: "secondary", size: "sm" }), "shrink-0 self-start sm:self-auto")}>
          {retryLabel}
        </button>
      )}
    </div>
  );
}

export function FormSuccess({ title, message }: { title: string; message?: string }) {
  return (
    <div role="status" className="flex flex-col items-start gap-5 py-6 sm:py-10">
      <span className="status-chip h-7 gap-2 px-3 text-[13px] font-semibold text-stage-1">
        <Station stage={1} kind="call" size="sm" />
        <CircleCheck aria-hidden className="size-4" />
      </span>
      <div className="flex flex-col gap-2">
        {/* Focused on mount so keyboard and screen-reader users land on the result. */}
        <h2 ref={(el) => el?.focus()} tabIndex={-1} className="text-[clamp(26px,2.6vw,34px)] leading-[1.04] font-extrabold tracking-[-0.024em] outline-none">
          {title}
        </h2>
        {message && <p className="type-lead max-w-[46ch] text-fg-muted">{message}</p>}
      </div>
    </div>
  );
}
