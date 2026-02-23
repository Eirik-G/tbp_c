import { defineType, defineField } from "sanity";

export const galleryEmbedType = defineType({
  name: "galleryEmbed",
  title: "Galleri-innbygging",
  type: "object",
  fields: [
    defineField({
      name: "gallery",
      title: "Galleri",
      type: "reference",
      to: [{ type: "gallery" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "display",
      title: "Visningstype",
      type: "string",
      options: {
        list: [
          { title: "Enkeltbilde", value: "single" },
          { title: "Karusell", value: "carousel" },
        ],
        layout: "radio",
      },
      initialValue: "carousel",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imageIndex",
      title: "Bildeindeks (kun for enkeltbilde)",
      type: "number",
      description: "Nullindeksert. Første bilde = 0.",
      hidden: ({ parent }) =>
        (parent as { display?: string } | undefined)?.display !== "single",
    }),
    defineField({
      name: "showTitle",
      title: "Vis galleritittel",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "linkToGallery",
      title: "Lenke til fullgalleri",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      galleryTitle: "gallery.title",
      display: "display",
    },
    prepare({ galleryTitle, display }: { galleryTitle?: string; display?: string }) {
      return {
        title: galleryTitle ?? "Galleri-innbygging",
        subtitle: display === "single" ? "Enkeltbilde" : "Karusell",
      };
    },
  },
});
