import { defineType, defineField } from "sanity";
import { portableTextBody } from "./portableTextBody";

export const homePageType = defineType({
  name: "homePage",
  title: "Forside",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fields: [
    defineField({
      name: "title",
      title: "Tittel",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hero",
      title: "Hero-seksjon",
      type: "heroSection",
    }),
    defineField({
      name: "trailStatus",
      title: "Løypestatus",
      type: "object",
      fields: [
        defineField({
          name: "green",
          title: "Grønn løype – åpen",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "greenComment",
          title: "Grønn – kommentar",
          type: "string",
        }),
        defineField({
          name: "blue",
          title: "Blå løype – åpen",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "blueComment",
          title: "Blå – kommentar",
          type: "string",
        }),
        defineField({
          name: "red",
          title: "Rød løype – åpen",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "redComment",
          title: "Rød – kommentar",
          type: "string",
        }),
        defineField({
          name: "black",
          title: "Svart løype – åpen",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "blackComment",
          title: "Svart – kommentar",
          type: "string",
        }),
      ],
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
    select: { title: "title" },
    prepare({ title }: { title?: string }) {
      return { title: title ?? "Forside" };
    },
  },
});
