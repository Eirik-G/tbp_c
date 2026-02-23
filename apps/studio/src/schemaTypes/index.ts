import type { SchemaTypeDefinition } from "sanity";
import { figureImageType } from "./figureImageType";
import { galleryEmbedType } from "./galleryEmbedType";
import { seoType } from "./seoType";
import { heroSectionType } from "./heroSectionType";
import { homePageType } from "./homePageType";
import { pageType } from "./pageType";
import { blogPostType } from "./blogPostType";
import { galleryType } from "./galleryType";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Objects (must come before documents that reference them)
  figureImageType,
  galleryEmbedType,
  seoType,
  heroSectionType,

  // Documents
  homePageType,
  pageType,
  blogPostType,
  galleryType,
];
