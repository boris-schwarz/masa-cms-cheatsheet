import { type CollectionEntry, getCollection } from "astro:content";

/** filter out draft posts based on the environment */
export async function getAllSnippets(): Promise<CollectionEntry<"snippets">[]> {
  return await getCollection("snippets", ({ data }) => {
    return true;
  });
}
