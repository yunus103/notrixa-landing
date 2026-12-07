import { definePlugin } from "sanity";

/** Hides singleton types from the global "create" menu and removes their duplicate/delete actions. */
export const singletonPlugin = definePlugin<string[]>((types) => ({
  name: "singletonPlugin",
  document: {
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === "global" ? prev.filter((template) => !types.includes(template.templateId)) : prev,
    actions: (prev, { schemaType }) =>
      types.includes(schemaType) ? prev.filter(({ action }) => action !== "duplicate" && action !== "delete") : prev,
  },
}));
