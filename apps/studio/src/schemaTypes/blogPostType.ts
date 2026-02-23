import { defineType, defineField } from "sanity";
import { portableTextBody } from "./portableTextBody";

export const blogPostType = defineType({
  name: "blogPost",
  title: "Nyhetsinnlegg",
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
      name: "publishedAt",
      title: "Publiseringsdato",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Forfatter",
      type: "string",
    }),
    defineField({
      name: "excerpt",
      title: "Ingress / sammendrag",
      type: "text",
      rows: 3,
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
  orderings: [
    {
      title: "Nyeste først",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "publishedAt",
      media: "hero.image",
    },
    prepare({ title, subtitle, media }: { title?: string; subtitle?: string; media?: unknown }) {
      return {
        title: title ?? "Innlegg",
        subtitle: subtitle
          ? new Date(subtitle).toLocaleDateString("nb-NO")
          : undefined,
        media,
      };
    },
  },
});
