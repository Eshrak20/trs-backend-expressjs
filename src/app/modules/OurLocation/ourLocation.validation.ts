import { z } from "zod";

export const createOurLocationZodSchema = z.object({
  body: z.object({
    name: z
      .string({ invalid_type_error: "Name must be string" })
      .min(3, { message: "Name is required" }),

    officeCategory: z
      .string({ invalid_type_error: "Office category must be string" })
      .min(3, { message: "Office category is required" }),

    address: z
      .string({ invalid_type_error: "Address must be string" })
      .min(5, { message: "Address is required" }),

    phoneNumber: z
      .string({ invalid_type_error: "Phone number must be string" })
      .min(7, { message: "Phone number is required" }),

    googleMapEmbedded: z
      .string({ invalid_type_error: "Google map embed must be string" })
      .min(10, { message: "Google map embed is required" }),
  }),
});

export const updateOurLocationZodSchema = z.object({
  body: createOurLocationZodSchema.shape.body.partial(),
});
