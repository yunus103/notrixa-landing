const integer = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

export function formatNumber(value: number) {
  return integer.format(Math.round(value));
}

export function withUnit(value: number, unit?: string) {
  const n = formatNumber(value);
  if (!unit) return n;
  // Turkish writes the percent sign before the number.
  return unit === "%" ? `%${n}` : `${n} ${unit}`;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Slider fill position for the range-accent utility. */
export function fillPercent(value: number, min: number, max: number) {
  return max > min ? `${((clamp(value, min, max) - min) / (max - min)) * 100}%` : "0%";
}
