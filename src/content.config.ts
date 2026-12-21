import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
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

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['News', 'Impact', 'Announcement']),
    excerpt: z.string(),
    company: z.string().optional(),
    tbc: z.boolean().default(false),
  }),
});

const jobs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    location: z.string(),
    type: z.enum(['Full-time', 'Part-time', 'Contract']),
    level: z.enum(['Leadership', 'Management', 'Professional', 'Entry']),
    summary: z.string(),
    closes: z.coerce.date().optional(),
    open: z.boolean().default(true),
    tbc: z.boolean().default(false),
  }),
});

export const collections = { companies, people, news, jobs };
