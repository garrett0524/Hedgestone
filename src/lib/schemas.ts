import { z } from "zod";

/* ─── Constants ─── */

export const LEAD_TYPES = ["seller", "buyer", "scaler"] as const;
export type LeadType = (typeof LEAD_TYPES)[number];

export const REVENUE_RANGES = [
  "<$500K",
  "$500K-$1M",
  "$1M-$3M",
  "$3M-$5M",
  "$5M-$10M",
  "$10M+",
] as const;

export const EBITDA_RANGES = [
  "<$500K",
  "$500K-$1M",
  "$1M-$3M",
  "$3M-$5M",
  "$5M-$10M",
  "$10M+",
] as const;

export const SELLER_TIMELINES = [
  "ASAP",
  "3-6 months",
  "6-12 months",
  "1-2 years",
  "Just exploring",
] as const;

export const BUYER_BUDGETS = [
  "<$250K",
  "$250K-$500K",
  "$500K-$1M",
  "$1M-$3M",
  "$3M-$5M",
  "$5M+",
] as const;

export const BUYER_TIMELINES = [
  "Immediately",
  "1-3 months",
  "3-6 months",
  "6-12 months",
  "Just exploring",
] as const;

export const SCALER_CONSTRAINTS = [
  "Sales",
  "Marketing",
  "Operations",
  "Finance",
  "Leadership",
  "Technology/AI",
] as const;

export const SCALER_EXIT_TIMELINES = [
  "1-2 years",
  "2-3 years",
  "3-5 years",
  "5+ years",
  "No specific timeline",
] as const;

/* ─── Base Schema ─── */

const baseFieldsSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

/* ─── Seller Schema ─── */

export const sellerSchema = baseFieldsSchema.extend({
  leadType: z.literal("seller"),
  companyName: z.string().min(1, "Company name is required"),
  industry: z.string().min(1, "Industry is required"),
  location: z.string().min(1, "Location is required"),
  revenueRange: z.enum(REVENUE_RANGES, {
    message: "Please select a revenue range",
  }),
  ebitdaRange: z.enum(EBITDA_RANGES).optional(),
  timelineToSell: z.enum(SELLER_TIMELINES, {
    message: "Please select a timeline",
  }),
  reasonForSelling: z.string().optional(),
});

/* ─── Buyer Schema ─── */

export const buyerSchema = baseFieldsSchema.extend({
  leadType: z.literal("buyer"),
  preferredIndustries: z.string().min(1, "Preferred industries is required"),
  locationPreference: z.string().min(1, "Location preference is required"),
  budgetRange: z.enum(BUYER_BUDGETS, {
    message: "Please select a budget range",
  }),
  timeline: z.enum(BUYER_TIMELINES, {
    message: "Please select a timeline",
  }),
});

/* ─── Scaler Schema ─── */

export const scalerSchema = baseFieldsSchema.extend({
  leadType: z.literal("scaler"),
  businessName: z.string().min(1, "Business name is required"),
  industry: z.string().min(1, "Industry is required"),
  mainConstraint: z.enum(SCALER_CONSTRAINTS, {
    message: "Please select a main constraint",
  }),
  timelineToExit: z.enum(SCALER_EXIT_TIMELINES, {
    message: "Please select a timeline",
  }),
});

/* ─── Discriminated Union ─── */

export const intakeFormSchema = z.discriminatedUnion("leadType", [
  sellerSchema,
  buyerSchema,
  scalerSchema,
]);

/* ─── Types ─── */

export type SellerFormData = z.infer<typeof sellerSchema>;
export type BuyerFormData = z.infer<typeof buyerSchema>;
export type ScalerFormData = z.infer<typeof scalerSchema>;
export type IntakeFormData = z.infer<typeof intakeFormSchema>;

/* ─── Schema Lookup ─── */

export const schemaByLeadType = {
  seller: sellerSchema,
  buyer: buyerSchema,
  scaler: scalerSchema,
} as const;
