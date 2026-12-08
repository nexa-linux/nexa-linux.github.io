import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  description: z.string(),
  cover: z.string().optional(),
  date: z.coerce.date(),
  category: z.enum(['Development', 'Project News', 'Technology', 'Releases', 'Community', 'Security', 'Announcements']),
  author: z.string().default('Nexa Linux Team'),
  status: z.enum(['published', 'draft']).default('draft'),
  featured: z.boolean().default(false),
});

const editorialCollection = (folder: string) => defineCollection({
  loader: glob({ pattern: '**/*.md', base: `./src/content/${folder}` }),
  schema,
});

export const collections = {
  news: editorialCollection('news'),
  announcements: editorialCollection('announcements'),
  releases: editorialCollection('releases'),
};
