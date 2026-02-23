import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/schemaTypes";
import { structure } from "./src/structure";

const projectId = process.env["SANITY_STUDIO_PROJECT_ID"];
const dataset = process.env["SANITY_STUDIO_DATASET"] ?? "production";

if (!projectId) {
  throw new Error("Missing SANITY_STUDIO_PROJECT_ID environment variable");
}

export default defineConfig({
  name: "tallodden-bike-park",
  title: "Tallodden Bike Park",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
});
