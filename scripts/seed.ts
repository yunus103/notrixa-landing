/**
 * Creates every singleton document from the schema `initialValue`s, so a fresh
 * dataset renders a complete site without opening each document in Studio.
 * Defaults stay defined only in the schemas.
 *
 *   npm run seed                  create missing documents, never touch existing ones
 *   SEED_OVERWRITE=1 npm run seed replace existing documents with defaults (destroys edits)
 */
import { createClient } from "@sanity/client";
import { schemaTypes } from "../src/sanity/schemaTypes";
import { SINGLETONS } from "../src/sanity/singletons";

process.loadEnvFile(".env.local");

interface FieldDef {
  name: string;
  type: string;
  fields?: FieldDef[];
  initialValue?: unknown;
}

const registry = new Map<string, FieldDef>(
  (schemaTypes as unknown as FieldDef[]).map((type) => [type.name, type])
);

function resolve(value: unknown) {
  return typeof value === "function" ? value() : value;
}

// Mirrors Studio behaviour: a field's own initialValue wins; otherwise object
// fields (inline or named) are filled from their nested fields' defaults.
function initialValueOf(field: FieldDef): unknown {
  if (field.initialValue !== undefined) {
    const value = resolve(field.initialValue);
    const named = registry.get(field.type);
    return named?.fields && value && typeof value === "object" && !Array.isArray(value)
      ? { _type: field.type, ...value }
      : value;
  }
  const named = registry.get(field.type);
  const fields = field.fields ?? (named?.type === "object" ? named.fields : undefined);
  if (!fields) return undefined;
  const value = valuesFor(fields);
  if (Object.keys(value).length === 0) return undefined;
  return named ? { _type: field.type, ...value } : value;
}

function valuesFor(fields: FieldDef[]) {
  const out: Record<string, unknown> = {};
  for (const field of fields) {
    const value = initialValueOf(field);
    if (value !== undefined) out[field.name] = value;
  }
  return out;
}

async function main() {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) throw new Error("SANITY_WRITE_TOKEN is missing in .env.local");

  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: "2024-01-01",
    token,
    useCdn: false,
  });

  const overwrite = process.env.SEED_OVERWRITE === "1";
  const transaction = client.transaction();

  for (const name of SINGLETONS) {
    const type = registry.get(name);
    if (!type?.fields) throw new Error(`Unknown singleton type: ${name}`);
    const doc = { _id: name, _type: name, ...valuesFor(type.fields) };
    if (overwrite) transaction.createOrReplace(doc);
    else transaction.createIfNotExists(doc);
  }

  await transaction.commit();
  console.log(`${overwrite ? "Replaced" : "Ensured"} ${SINGLETONS.length} singleton documents.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
