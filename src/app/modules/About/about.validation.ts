import { z } from "zod";

export const createAboutZodSchema = z.object({
  whoWeAre: z.string({ invalid_type_error: "WhoWeAre must be string" }).min(5),
  ourVision: z.string({ invalid_type_error: "OurVision must be string" }).min(5),
  ourMission: z.string({ invalid_type_error: "OurMission must be string" }).min(5),
  bannerImage: z.string({ invalid_type_error: "BannerImage must be string" }).min(5),
});

export const updateAboutZodSchema = createAboutZodSchema.partial();

