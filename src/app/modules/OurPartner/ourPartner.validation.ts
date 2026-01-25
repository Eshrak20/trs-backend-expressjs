import { z } from "zod";

export const createOurPartnerZodSchema = z.object({
  name: z.string({ invalid_type_error: "Name must be string" }).min(2),
  location: z.string({ invalid_type_error: "Location must be string" }).min(2),
  website: z.string({ invalid_type_error: "Website must be string" }).url(),
  logo: z.string({ invalid_type_error: "Logo must be string" }).min(5),
});

export const updateOurPartnerZodSchema = createOurPartnerZodSchema.partial();

