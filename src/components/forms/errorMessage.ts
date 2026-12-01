import type { ErrorCode } from "@/lib/forms/validation";
import type { FormMessages } from "@/types";

/** Maps a validation code to its Sanity-managed message. */
export function errorMessage(code: ErrorCode | undefined, messages: FormMessages & { errorSelect?: string }) {
  if (!code) return undefined;
  const map: Record<ErrorCode, string> = {
    required: messages.errorRequired,
    select: messages.errorSelect ?? messages.errorRequired,
    email: messages.errorEmail,
    phone: messages.errorPhone,
    tooShort: messages.errorTooShort,
    tooLong: messages.errorTooLong,
    consent: messages.errorConsent,
  };
  return map[code];
}
