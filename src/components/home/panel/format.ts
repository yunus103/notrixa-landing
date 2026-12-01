const integer = new Intl.NumberFormat("tr-TR");
const oneDecimal = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const formatNumber = (n: number) => integer.format(n);
export const formatDecimal = (n: number) => oneDecimal.format(n);
export const formatPercent = (n: number) => `%${oneDecimal.format(n)}`;

export function formatLira(n: number, signed = false) {
  const sign = n < 0 ? "−" : signed ? "+" : "";
  return `${sign}${integer.format(Math.abs(n))} ₺`;
}
