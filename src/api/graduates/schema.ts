import { z } from 'zod';

export const graduateFeaturedWorkSchema = z.object({
  id: z.string(),
  title: z.string(),
  thumbnailId: z.string().nullable(),
});

export const graduateWorkEntrySchema = z.object({
  workId: z.string(),
  graduateId: z.string(),
  work: z.object({
    id: z.string(),
    title: z.string(),
  }),
});

export const graduateListItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  englishName: z.string(),
  photoUrl: z.string().nullable(),
  email: z.string().nullable(),
  instagram: z.string().nullable(),
  featuredWorkId: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  featuredWork: graduateFeaturedWorkSchema.nullable(),
  works: z.array(graduateWorkEntrySchema),
});

export const graduatesResponseSchema = z.array(graduateListItemSchema);

export type GraduateListItem = z.infer<typeof graduateListItemSchema>;
