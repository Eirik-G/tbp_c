import { defineArrayMember } from "sanity";

export const portableTextBody = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Normal", value: "normal" },
      { title: "H1", value: "h1" },
      { title: "H2", value: "h2" },
      { title: "H3", value: "h3" },
      { title: "Sitat", value: "blockquote" },
    ],
    lists: [
      { title: "Punktliste", value: "bullet" },
      { title: "Nummerert liste", value: "number" },
    ],
    marks: {
      decorators: [
        { title: "Fet", value: "strong" },
        { title: "Kursiv", value: "em" },
      ],
      annotations: [
        defineArrayMember({
          name: "link",
          type: "object",
          title: "Lenke",
          fields: [
            {
              name: "href",
              type: "url",
              title: "URL",
              validation: (rule) =>
                rule.uri({ scheme: ["http", "https", "mailto", "tel"] }),
            },
          ],
        }),
      ],
    },
  }),
  defineArrayMember({ type: "figureImage" }),
  defineArrayMember({ type: "galleryEmbed" }),
];
