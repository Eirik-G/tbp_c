import { defineType, defineField } from "sanity";

export const seoType = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta-tittel",
      type: "string",
      description: "Overskriver standard tittel i søkemotorer. Anbefalt: maks 60 tegn.",
    }),
    defineField({
      name: "metaDescription",
      title: "Meta-beskrivelse",
      type: "text",
      rows: 3,
      description: "Beskrivelse for søkemotorer. Anbefalt: 120–160 tegn.",
    }),
    defineField({
      name: "ogImage",
      title: "Open Graph-bilde",
      type: "image",
      description: "Bilde for deling på sosiale medier. Anbefalt: 1200×630 px.",
      options: { hotspot: true },
    }),
  ],
});
