import { defineType, defineField } from "sanity";

export const heroSectionType = defineType({
  name: "heroSection",
  title: "Hero-seksjon",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Bilde",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      title: "Tittel",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "ingress",
      title: "Ingress",
      type: "text",
      rows: 3,
    }),
  ],
});
