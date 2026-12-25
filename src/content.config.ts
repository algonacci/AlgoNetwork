import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    keyword: z.string(),
    cover: z.string().optional(),
    cover_alt: z.string().optional(),
    cover_author: z.string().optional(),
    cover_author_url: z.string().optional(),
    cover_source_url: z.string().optional(),
  }),
});

const profile = z.object({
  title: z.string().max(35),
  description: z.string().max(155),
  intro: z.string(),
  updated: z.coerce.date(),
});

const unit = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/unit" }),
  schema: profile,
});

const unitEn = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/en/unit" }),
  schema: profile,
});

export const collections = { blog, unit, unitEn };
