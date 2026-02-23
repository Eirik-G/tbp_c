import { defineType, defineField } from "sanity";
import { portableTextBody } from "./portableTextBody";

export const pageType = defineType({
  name: "page",
  title: "Side",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Tittel",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hero",
      title: "Hero-seksjon",
      type: "heroSection",
    }),
    defineField({
      name: "body",
      title: "Innhold",
      type: "array",
      of: portableTextBody,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "slug.current" },
  },
});
