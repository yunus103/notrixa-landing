/** Returns the href only if it is a relative path or an http(s)/mailto/tel URL; blocks javascript: and similar. */
export function safeHref(href: string | undefined): string | undefined {
  const value = href?.trim();
  if (!value) return undefined;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  if (value.startsWith("#")) return value;
  return /^(https?:|mailto:|tel:)/i.test(value) ? value : undefined;
}
