import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

const projectId = process.env["NEXT_PUBLIC_SANITY_PROJECT_ID"];
const dataset = process.env["NEXT_PUBLIC_SANITY_DATASET"] ?? "production";
const apiVersion =
  process.env["NEXT_PUBLIC_SANITY_API_VERSION"] ?? "2024-01-01";

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable");
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === "production",
  token: process.env["SANITY_API_READ_TOKEN"],
});

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
