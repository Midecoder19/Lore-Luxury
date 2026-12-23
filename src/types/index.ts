export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  hairType: string;
  texture: string;
  length: string;
  colour: string;
  density: string;
  laceType?: string;
  stockQuantity: number;
  isAvailable: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  _id: string;
  orderReference: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryLocation: string;
  products: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  quantity: number;
  additionalInstructions?: string;
  status: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface Settings {
  _id?: string;
  businessName: string;
  logo?: string;
  description?: string;
  whatsappNumber: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
  openingHours?: string;
  announcementBar?: string;
  homepageContent: {
    heroHeadline?: string;
    heroDescription?: string;
  };
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}
