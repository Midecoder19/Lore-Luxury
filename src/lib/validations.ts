import { z } from "zod";

const phoneSchema = z
  .string()
  .trim()
  .min(7, "Phone number is required")
  .max(20, "Phone number is too long")
  .regex(/^\+?[0-9][0-9\s-]{5,18}[0-9]$/, "Enter a valid phone number");

export const productSchema = z.object({
  name: z.string().min(2, "Product name is required").max(100),
  slug: z.string().min(2, "Slug is required").max(100),
  description: z.string().min(10, "Description is required"),
  shortDescription: z.string().max(300).optional(),
  price: z.coerce.number().positive("Price must be positive"),
  compareAtPrice: z.coerce.number().nonnegative().optional(),
  images: z.array(z.string().url()).min(1, "At least one image is required"),
  category: z.string().min(1, "Category is required"),
  hairType: z.string().min(1, "Hair type is required"),
  texture: z.string().min(1, "Texture is required"),
  length: z.string().min(1, "Length is required"),
  colour: z.string().min(1, "Colour is required"),
  density: z.string().min(1, "Density is required"),
  laceType: z.string().optional(),
  stockQuantity: z.coerce.number().int().nonnegative(),
  isAvailable: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isPublished: z.boolean().default(true),
});

export const categorySchema = z.object({
  name: z.string().min(2, "Category name is required").max(100),
  slug: z.string().min(2, "Slug is required").max(100),
  description: z.string().max(500).optional(),
  isActive: z.boolean().default(true),
});

export const orderSchema = z.object({
  customerName: z.string().min(2, "Full name is required"),
  customerPhone: phoneSchema,
  customerEmail: z.string().email("Invalid email").optional().or(z.literal("")),
  deliveryLocation: z.string().min(5, "Delivery location is required"),
  products: z.array(
    z.object({
      productId: z.string(),
      name: z.string(),
      price: z.coerce.number().positive(),
      quantity: z.coerce.number().int().positive(),
    })
  ).min(1, "At least one product is required"),
  quantity: z.coerce.number().int().positive().max(100, "Quantity is too large"),
  additionalInstructions: z.string().optional(),
});

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: phoneSchema,
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const adminLoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const settingsSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  description: z.string().optional(),
  whatsappNumber: z.string().min(5, "WhatsApp number is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  address: z.string().min(5, "Address is required"),
  instagramUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  facebookUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  tiktokUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  socialLinks: z.object({
    instagram: z.string().url().optional(),
    facebook: z.string().url().optional(),
    tiktok: z.string().url().optional(),
  }).optional(),
  homepageContent: z.object({
    heroHeadline: z.string().optional(),
    heroDescription: z.string().optional(),
  }).optional(),
  openingHours: z.string().optional(),
  announcementBar: z.string().optional(),
  heroHeadline: z.string().optional(),
  heroDescription: z.string().optional(),
});
