import { Settings } from "@/types";

export const COLLECTIONS = [
  { name: "Bone Straight", slug: "bone-straight" },
  { name: "Body Wave", slug: "body-wave" },
  { name: "Water Wave", slug: "water-wave" },
  { name: "Deep Wave", slug: "deep-wave" },
  { name: "Curly Hair", slug: "curly-hair" },
  { name: "Bob Wigs", slug: "bob-wigs" },
];

export const HAIR_TEXTURES = ["Straight", "Body Wave", "Water Wave", "Deep Wave", "Curly", "Kinky"];

export const HAIR_LENGTHS = ["10 inches", "12 inches", "14 inches", "16 inches", "18 inches", "20 inches", "22 inches", "24 inches", "26 inches", "28 inches", "30 inches"];

export const HAIR_TYPES = ["Virgin Hair", "Remy Hair", "Synthetic"];

export const COLOURS = ["Natural Black", "Dark Brown", "Light Brown", "Ombre", "Honey Blonde", "Burgundy"];

export const DENSITIES = ["130%", "150%", "180%", "200%", "250%"];

export const LACE_TYPES = ["Swiss Lace", "HD Lace", "Transparent Lace", "No Lace"];

export const ORDER_STATUSES = [
  "Pending",
  "Contacted",
  "Confirmed",
  "Processing",
  "Ready for Delivery",
  "Delivered",
  "Cancelled",
];

export const ENQUIRY_STATUSES = ["New", "Read", "Resolved"];

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Collections", href: "/collections" },
  { name: "Our Story", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const DEFAULT_SETTINGS: Partial<Settings> = {
  businessName: "LORE LUX",
  whatsappNumber: "",
  email: "hello@loreluxhair.com",
  phone: "",
  address: "",
  socialLinks: {},
  announcementBar: "",
  homepageContent: {
    heroHeadline: "Premium Luxury Wigs & Hair Extensions",
    heroDescription: "Exquisite hair collections crafted for the modern woman.",
  },
};
