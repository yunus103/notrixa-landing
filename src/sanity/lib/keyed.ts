// Array items in initialValue need _type and _key, otherwise Studio shows
// "missing keys" warnings that non-technical editors cannot resolve.
export function keyed<T extends object>(type: string, items: T[]) {
  return items.map((item, i) => ({ _type: type, _key: `${type}${i}`, ...item }));
}
