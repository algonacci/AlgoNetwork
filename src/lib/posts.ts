import { getCollection } from "astro:content";

export const getPosts = async () =>
  (await getCollection("blog")).sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id));
