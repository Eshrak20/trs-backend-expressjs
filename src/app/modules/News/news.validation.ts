import { z } from "zod";

export const createNewsZodSchema = z.object({
  title: z
    .string({ invalid_type_error: "Title must be string" })
    .min(5, { message: "Title must be at least 5 characters long" })
    .max(150, { message: "Title cannot exceed 150 characters" }),

  description: z
    .string({ invalid_type_error: "Description must be string" })
    .min(20, { message: "Description must be at least 20 characters long" })
    .max(2000, { message: "Description cannot exceed 2000 characters" }),

  image: z
    .string({ invalid_type_error: "Image must be string" })
    .url({ message: "Image must be a valid URL" }),

  category: z
    .string({ invalid_type_error: "Category must be string" })
    .min(3, { message: "Category is required" }),
});

export const updateNewsZodSchema = createNewsZodSchema.partial();
