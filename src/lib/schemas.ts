import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().min(2, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens"),
  category: z.string().min(1, "Category is required"),
  price: z.number().positive("Price must be positive"),
  fabric: z.string().min(1, "Fabric is required"),
  description: z.string().optional(),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  moq: z.number().int().positive("MOQ must be at least 1"),
  dispatch_days: z.number().int().positive("Dispatch days must be positive"),
  images: z.array(z.string().url("Invalid image URL")).min(1, "At least one image required"),
  video: z.string().nullable().default(null),
  colors: z.array(z.string()).min(1, "At least one colour required"),
  length: z.string().optional(),
  blouse_included: z.boolean(),
  is_new_arrival: z.boolean(),
  is_trending: z.boolean(),
  is_featured: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productSchema>;

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const offerSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  discount_percent: z.coerce.number().min(1).max(100),
  product_ids: z.array(z.string()),
  active: z.boolean().default(true),
  banner_type: z.enum(["discount", "festival"]).default("discount"),
  starts_at: z.string(),
  ends_at: z.string(),
});

export type OfferFormValues = z.infer<typeof offerSchema>;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
