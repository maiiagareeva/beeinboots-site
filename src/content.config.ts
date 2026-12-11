// Series content collection (docs/SPEC.md §4.5). One markdown file per series in src/content/series/.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const series = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/series' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // "PouringRain"
      short: z.string(), // breadcrumb and lightbox caption name, e.g. "Rainy"
      place: z.string(), // card line, e.g. "[Moscow]"
      count: z.string(), // card line, e.g. "[20]"
      year: z.string(),
      order: z.number(),
      cover: image(),
      coverPosition: z.string().default('50% 50%'), // object-position of the 4:5 card
      coverBg: z.string(), // grey behind the card image, from the design
      photos: z.array(
        z.object({
          src: image().optional(), // no file yet -> grey [photo] placeholder
          alt: z.string(),
          place: z.string(),
          date: z.string(), // 'YYYY-MM-DD' when known; placeholders kept verbatim
          tags: z.array(z.string()).default([]),
          layout: z.enum(['full', 'half', 'center']),
          bg: z.string().optional(), // placeholder grey
        }),
      ),
    }),
});

export const collections = { series };
