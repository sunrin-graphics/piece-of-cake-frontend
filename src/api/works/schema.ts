import { z } from 'zod';

export const fileSchema = z.object({
  id: z.string(),
  name: z.string(),
  url: z.string(),
  type: z.string(),
  size: z.number(),
  mimeType: z.string(),
  createdAt: z.string(),
});

export const mediaSchema = z.object({
  id: z.string(),
  workId: z.string(),
  type: z.string(),
  url: z.string(),
  caption: z.string().nullable(),
  order: z.number(),
});

export const graduateSchema = z.object({
  id: z.string(),
  name: z.string(),
  photoUrl: z.string().nullable(),
  email: z.string().nullable(),
  instagram: z.string().nullable(),
  featuredWorkId: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const workGraduateSchema = z.object({
  workId: z.string(),
  graduateId: z.string(),
  graduate: graduateSchema,
});

export const workSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  thumbnailId: z.string().nullable(),
  keywords: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  thumbnail: fileSchema.nullable(),
  media: z.array(mediaSchema),
  graduates: z.array(workGraduateSchema),
});

export const worksResponseSchema = z.array(workSchema);

export type ApiFile = z.infer<typeof fileSchema>;
export type Media = z.infer<typeof mediaSchema>;
export type Graduate = z.infer<typeof graduateSchema>;
export type WorkGraduate = z.infer<typeof workGraduateSchema>;
export type Work = z.infer<typeof workSchema>;
