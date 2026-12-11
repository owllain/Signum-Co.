import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/servicios' }),
  schema: z.object({
    order: z.number(),
    slug: z.string(),
    name: z.string(),
    shortTitle: z.string(),
    summary: z.string(),
    problem: z.string(),
    problemSymptoms: z.array(z.string()).length(3),
    businessImpact: z.string(),
    capabilities: z.array(z.string()).length(4),
    pipeline: z.array(
      z.object({
        step: z.string(),
        detail: z.string(),
      })
    ).length(4),
    outcomes: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ).length(3),
    stack: z.string(),
  }),
});

const equipo = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/equipo' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    role: z.string(),
    focus: z.string(),
    bio: z.string(),
    linkedin: z.string().url(),
    initials: z.string(),
  }),
});

export const collections = { servicios, equipo };
