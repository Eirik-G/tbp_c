import { defineType, defineField } from "sanity";

export const galleryType = defineType({
  name: "gallery",
  title: "Galleri",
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
      name: "description",
      title: "Beskrivelse",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "images",
      title: "Bilder",
      type: "array",
      of: [{ type: "figureImage" }],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "images.0.image",
    },
    prepare({ title, media }: { title?: string; media?: unknown }) {
      return { title: title ?? "Galleri", media };
    },
  },
});
