import { z } from "zod";

export const createSettingsZodSchema = z.object({
  siteName: z
    .string({ invalid_type_error: "Site name must be string" })
    .min(2, { message: "Site name is required" }),

  siteTagline: z.string().optional(),

  logo: z.string().optional(),
  logoDark: z.string().optional(),
  favicon: z.string().optional(),

  primaryPhone: z.string().optional(),
  secondaryPhone: z.string().optional(),

  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const updateSettingsZodSchema =
  createSettingsZodSchema.partial();
