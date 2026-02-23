import { defineType, defineField } from "sanity";

export const figureImageType = defineType({
  name: "figureImage",
  title: "Bilde med metadata",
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
      name: "alt",
      title: "Alternativ tekst",
      type: "string",
      description: "Beskrivelse av bildet for skjermlesere og SEO.",
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "caption",
      title: "Bildetekst",
      type: "string",
    }),
    defineField({
      name: "credit",
      title: "Fotokreditering",
      type: "string",
    }),
  ],
  preview: {
    select: {
      media: "image",
      title: "alt",
      subtitle: "caption",
    },
  },
});
