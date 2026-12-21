import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection below is website content that the admin will manage later (PRD §13).
// Until the admin exists, edit these files directly.

const companies = defineCollection({
  loader: file('src/content/companies.json'),
  schema: z.object({
    name: z.string(),
    shortName: z.string().optional(),
    sector: z.string(),
    summary: z.string(),
    services: z.array(z.string()),
    url: z.string().url().optional(),
    logo: z.string().optional(),
    status: z.enum(['live', 'coming-soon']).default('live'),
    tbc: z.boolean().default(false),
    order: z.number(),
  }),
});

const people = defineCollection({
  loader: file('src/content/people.json'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(['founder', 'board', 'management']),
    bio: z.string(),
    photo: z.string().optional(),
    tbc: z.boolean().default(false),
    order: z.number(),
  }),
});

export const collections = { companies, people };
