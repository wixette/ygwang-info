import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const POEM_FORMS = ['古近体', '词', '现代诗', '偈子', '骈文', '顺口溜', '其他'] as const;

const load = (name: string) =>
  glob({ pattern: '**/[^_]*.{md,mdx}', base: `./src/content/${name}` });

const poemCollection = defineCollection({
  loader: load('poems'),
  schema: z.object({
    title: z.string(),
    author: z.string().default('王咏刚'),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    form: z.enum(POEM_FORMS).default('其他'),
    featured: z.boolean().default(false),
    layout: z.string().optional(),
  }),
});

const postCollection = (name: string) => defineCollection({
  loader: load(name),
  schema: z.object({
    title: z.string(),
    author: z.string().default('王咏刚'),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    toc: z.boolean().default(false),
    layout: z.string().optional(),
  }),
});

export const collections = {
  poems: poemCollection,
  essays: postCollection('essays'),
  fictions: postCollection('fictions'),
  creations: postCollection('creations'),
};
