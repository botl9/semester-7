import { defineCollection, z } from 'astro:content';

const labsCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    experimentNo: z.number(),
    subjectCode: z.string(),
  }),
});

export const collections = {
  labs: labsCollection,
};
