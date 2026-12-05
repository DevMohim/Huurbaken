import { z } from "zod";
import {
  callbackPreferences,
  conditions,
  propertyTypes,
  salutations,
  timelines,
} from "./lead";

export const emailSchema = z.email();

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s()/.\-]{6,24}$/)
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  });

/**
 * Full lead payload – re-validated as a whole before it is written to
 * localStorage, in addition to the per-step validation while filling the
 * funnel.
 */
export const leadPayloadSchema = z.object({
  propertyType: z.enum(propertyTypes),
  plz: z.string().regex(/^\d{5}$/),
  city: z.string().trim().min(1).max(100),
  livingArea: z.number().min(10).max(20000),
  rentedUnits: z.number().int().min(1).max(1000),
  /** null = "Weiß ich gerade nicht" */
  annualNetRent: z.number().min(0).nullable(),
  condition: z.enum(conditions),
  timeline: z.enum(timelines),
  salutation: z.enum(salutations),
  fullName: z.string().trim().min(2).max(120),
  email: emailSchema,
  phone: phoneSchema,
  callbackPreference: z.enum(callbackPreferences),
  notes: z.string().max(2000).optional(),
  privacyConsent: z.literal(true),
});

export type LeadPayload = z.infer<typeof leadPayloadSchema>;
