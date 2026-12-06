import { defineArrayMember, defineField, defineType } from "sanity";
import { Scale } from "lucide-react";
import { turkishSlugify } from "../../lib/slugify";

export const legalPageType = defineType({
  name: "legalPage",
  title: "Yasal Metin",
  type: "document",
  icon: Scale,
  fields: [
    defineField({
      name: "title",
      title: "Başlık",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Adres (slug)",
      type: "slug",
      description: "Sayfa sitenin kök adresinde açılır. Ör. kvkk-aydinlatma-metni → /kvkk-aydinlatma-metni",
      options: { source: "title", slugify: turkishSlugify },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Kısa açıklama",
      type: "text",
      rows: 3,
      description: "Başlığın altında ve arama sonuçlarında görünür.",
    }),
    defineField({
      name: "version",
      title: "Sürüm",
      type: "string",
      description: "Metin her değiştiğinde artırın. Ör. 1.0, 1.1",
      initialValue: "1.0",
    }),
    defineField({
      name: "updatedAt",
      title: "Son güncelleme tarihi",
      type: "date",
      options: { dateFormat: "DD.MM.YYYY" },
    }),
    defineField({
      name: "order",
      title: "Sıra",
      type: "number",
      description: "Yasal metinler listesinde küçük sayı önce gelir.",
      initialValue: 100,
    }),
    defineField({
      name: "body",
      title: "Metin",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraf", value: "normal" },
            { title: "Başlık", value: "h2" },
            { title: "Alt başlık", value: "h3" },
          ],
          marks: {
            decorators: [{ title: "Kalın", value: "strong" }],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  defineField({
                    name: "href",
                    title: "Adres",
                    type: "string",
                    description: "Site içi sayfa için / ile başlayın (ör. /cerez-politikasi). E-posta için mailto: kullanın.",
                    validation: (Rule) =>
                      Rule.custom((value?: string) =>
                        !value || /^(\/|#|mailto:|tel:|https?:\/\/)/.test(value) ? true : "Geçerli bir adres girin (ör. /kvkk-basvuru-formu veya https://...)"
                      ),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
  orderings: [{ title: "Sıra", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title", slug: "slug.current", version: "version" },
    prepare: ({ title, slug, version }) => ({ title, subtitle: `/${slug ?? ""}${version ? ` (v${version})` : ""}` }),
  },
});
