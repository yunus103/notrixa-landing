import { defineField, defineType } from "sanity";
import { MousePointerClick } from "lucide-react";

export const linkButtonType = defineType({
  name: "linkButton",
  title: "Buton",
  type: "object",
  icon: MousePointerClick,
  fields: [
    defineField({
      name: "label",
      title: "Buton yazısı",
      type: "string",
      description: "Butonun üzerinde görünen metin.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "href",
      title: "Gideceği adres",
      type: "string",
      description:
        "Site içindeki bir sayfa için / ile başlayın (ör. /demo). Ana sayfadaki bir bölüm için /#bolum-adi yazın. Başka bir siteye gidecekse adresi https:// ile yazın.",
      validation: (Rule) =>
        Rule.required().custom((value) =>
          !value || /^(\/|#|https?:\/\/|mailto:|tel:)/.test(value)
            ? true
            : "Adres /, #, https://, mailto: veya tel: ile başlamalı."
        ),
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});
