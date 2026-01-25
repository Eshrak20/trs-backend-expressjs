import { z } from "zod";

export const createHomeMiniAboutZodSchema = z.object({
  title: z
    .string({ invalid_type_error: "Title must be string" })
    .min(3, { message: "Title must be at least 3 characters long" })
    .max(100, { message: "Title cannot exceed 100 characters" }),

  description: z
    .string({ invalid_type_error: "Description must be string" })
    .min(10, { message: "Description must be at least 10 characters long" })
    .max(1000, { message: "Description cannot exceed 1000 characters" }),

  videoCode: z
    .string({ invalid_type_error: "VideoCode must be string" })
    .min(5, { message: "VideoCode is required" }),
});

export const updateHomeMiniAboutZodSchema =
  createHomeMiniAboutZodSchema.partial();
