import { z } from "zod";

export const createFormSubmissionZodSchema = z.object({
  fullName: z
    .string({ invalid_type_error: "Full name must be string" })
    .min(3, { message: "Full name must be at least 3 characters long" }),

  email: z
    .string({ invalid_type_error: "Email must be string" })
    .email({ message: "Invalid email format" }),

  phone: z
    .string({ invalid_type_error: "Phone must be string" })
    .min(7, { message: "Phone number is required" }),

  company: z.string().optional(),

  origin: z
    .string({ invalid_type_error: "Origin must be string" })
    .min(2, { message: "Origin is required" }),

  destination: z
    .string({ invalid_type_error: "Destination must be string" })
    .min(2, { message: "Destination is required" }),

  cargoType: z
    .string({ invalid_type_error: "Cargo type must be string" })
    .min(3, { message: "Cargo type is required" }),

  shippingMode: z.enum(["Air", "Sea", "Road", "Rail"]),

  weight: z
    .number({ invalid_type_error: "Weight must be number" })
    .positive({ message: "Weight must be greater than 0" }),
});
