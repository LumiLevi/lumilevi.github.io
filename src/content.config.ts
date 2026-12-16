import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    engine: z.array(z.string()).default([]),
    languages: z.array(z.string()).default([]),
    year: z.number().optional(),
    thumbnail: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(100)
  })
});

export const collections = { projects };
