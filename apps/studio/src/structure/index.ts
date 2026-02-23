import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Innhold")
    .items([
      // Singleton: Home Page
      S.listItem()
        .title("Forside")
        .id("homePage")
        .child(
          S.document()
            .schemaType("homePage")
            .documentId("homePage")
            .title("Forside")
        ),

      S.divider(),

      // Pages
      S.listItem()
        .title("Sider")
        .schemaType("page")
        .child(S.documentTypeList("page").title("Sider")),

      // Blog
      S.listItem()
        .title("Nyheter")
        .schemaType("blogPost")
        .child(S.documentTypeList("blogPost").title("Nyheter")),

      // Galleries
      S.listItem()
        .title("Gallerier")
        .schemaType("gallery")
        .child(S.documentTypeList("gallery").title("Gallerier")),
    ]);
