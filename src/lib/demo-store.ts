export type DemoOrderStatus =
  | "Pending"
  | "Contacted"
  | "Confirmed"
  | "Processing"
  | "Ready for Delivery"
  | "Delivered"
  | "Cancelled";

export type DemoEnquiryStatus = "New" | "Read" | "Resolved";

export interface DemoCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
  createdAt: string;
}

export interface DemoProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  hairType: string;
  texture: string;
  length: string;
  colour: string;
  density: string;
  laceType: string;
  stockQuantity: number;
  isAvailable: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DemoOrderProduct {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface DemoOrder {
  id: string;
  orderReference: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deliveryLocation: string;
  products: DemoOrderProduct[];
  quantity: number;
  additionalInstructions: string;
  status: DemoOrderStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface DemoEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: DemoEnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DemoSettings {
  businessName: string;
  logo: string;
  description: string;
  whatsappNumber: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  openingHours: string;
  announcementBar: string;
  homepageContent: {
    heroHeadline: string;
    heroDescription: string;
  };
}

export interface DemoDatabase {
  version: 1;
  categories: DemoCategory[];
  products: DemoProduct[];
  orders: DemoOrder[];
  enquiries: DemoEnquiry[];
  settings: DemoSettings;
  initializedAt: string;
}

let demoClientSnapshotRaw: string | null = null;
let demoClientSnapshot: DemoDatabase | null = null;

export const DEMO_DB_KEY = "loreLuxDemoDatabase";
export const DEMO_AUTH_KEY = "loreLuxDemoAuthenticated";
export const DEMO_EVENT = "loreLuxDemoStorage";

const now = "2026-01-10T12:00:00.000Z";

export function seedDatabase(): DemoDatabase {
  const categories: DemoCategory[] = [
    { id: "cat-bone", name: "Bone Straight", slug: "bone-straight", description: "Sleek, polished straight textures.", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1000&q=88", isActive: true, createdAt: now },
    { id: "cat-body", name: "Body Wave", slug: "body-wave", description: "Soft, voluminous waves.", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&q=88", isActive: true, createdAt: now },
    { id: "cat-water", name: "Water Wave", slug: "water-wave", description: "Defined, fluid wet-look waves.", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1000&q=88", isActive: true, createdAt: now },
    { id: "cat-deep", name: "Deep Wave", slug: "deep-wave", description: "Deep, glamorous wave patterns.", image: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=1000&q=88", isActive: true, createdAt: now },
    { id: "cat-curly", name: "Curly Hair", slug: "curly-hair", description: "Rich natural curls.", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1000&q=88", isActive: true, createdAt: now },
    { id: "cat-bob", name: "Bob Wigs", slug: "bob-wigs", description: "Modern, polished bob silhouettes.", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=1000&q=88", isActive: true, createdAt: now },
  ];

  const products: DemoProduct[] = [
    {
      id: "demo-bone-24",
      name: "Luxe Bone Straight 24",
      slug: "luxe-bone-straight-24",
      description: "A sleek, polished bone straight unit crafted for an elegant everyday silhouette.",
      shortDescription: "Sleek 24-inch bone straight luxury wig.",
      price: 185000,
      compareAtPrice: 210000,
      images: ["https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1200&q=88"],
      category: "bone-straight",
      hairType: "Virgin Hair",
      texture: "Bone Straight",
      length: "24 inches",
      colour: "Natural Black",
      density: "180%",
      laceType: "HD Lace",
      stockQuantity: 8,
      isAvailable: true,
      isFeatured: true,
      isBestSeller: true,
      isPublished: true,
      createdAt: "2026-01-10T12:00:00.000Z",
      updatedAt: "2026-01-10T12:00:00.000Z",
    },
    {
      id: "demo-body-20",
      name: "Silk Body Wave 20",
      slug: "silk-body-wave-20",
      description: "Soft body waves with graceful movement and a natural, dimensional finish.",
      shortDescription: "Soft 20-inch body wave luxury wig.",
      price: 168000,
      images: ["https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200&q=88"],
      category: "body-wave",
      hairType: "Virgin Hair",
      texture: "Body Wave",
      length: "20 inches",
      colour: "Natural Black",
      density: "150%",
      laceType: "Transparent Lace",
      stockQuantity: 12,
      isAvailable: true,
      isFeatured: true,
      isBestSeller: true,
      isPublished: true,
      createdAt: "2026-01-09T12:00:00.000Z",
      updatedAt: "2026-01-09T12:00:00.000Z",
    },
    {
      id: "demo-deep-22",
      name: "Velvet Deep Wave 22",
      slug: "velvet-deep-wave-22",
      description: "A full deep-wave unit with luxurious volume and a soft, elegant finish.",
      shortDescription: "Full 22-inch deep wave luxury wig.",
      price: 176000,
      images: ["https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=1200&q=88"],
      category: "deep-wave",
      hairType: "Remy Hair",
      texture: "Deep Wave",
      length: "22 inches",
      colour: "Natural Black",
      density: "180%",
      laceType: "HD Lace",
      stockQuantity: 5,
      isAvailable: true,
      isFeatured: false,
      isBestSeller: true,
      isPublished: true,
      createdAt: "2026-01-08T12:00:00.000Z",
      updatedAt: "2026-01-08T12:00:00.000Z",
    },
  ];

  return {
    version: 1,
    categories,
    products,
    orders: [],
    enquiries: [],
    settings: {
      businessName: "LORE LUX",
      logo: "",
      description: "Luxury wigs and carefully curated hair for confident, modern women.",
      whatsappNumber: "",
      email: "hello@loreluxhair.com",
      phone: "",
      address: "Lagos, Nigeria",
      socialLinks: {
        instagram: "",
        facebook: "",
        tiktok: "",
      },
      openingHours: "Monday - Saturday: 9:00 AM - 6:00 PM",
      announcementBar: "COMPLIMENTARY DELIVERY AVAILABLE ON SELECT ORDERS",
      homepageContent: {
        heroHeadline: "Beauty begins with the crown you wear.",
        heroDescription: "Discover beautifully curated luxury hair designed to complement your individuality and elevate your confidence.",
      },
    },
    initializedAt: now,
  };
}

const DEMO_SERVER_SNAPSHOT = seedDatabase();

export function getDemoServerSnapshot(): DemoDatabase {
  return DEMO_SERVER_SNAPSHOT;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function notify() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(DEMO_EVENT));
}

export function getDemoDatabase(): DemoDatabase {
  if (typeof window === "undefined") return clone(seedDatabase());
  try {
    const raw = window.localStorage.getItem(DEMO_DB_KEY);
    if (raw && demoClientSnapshot && demoClientSnapshotRaw === raw) {
      return demoClientSnapshot;
    }
    if (!raw) {
      const seeded = seedDatabase();
      window.localStorage.setItem(DEMO_DB_KEY, JSON.stringify(seeded));
      demoClientSnapshotRaw = JSON.stringify(seeded);
      demoClientSnapshot = clone(seeded);
      return demoClientSnapshot;
    }
    const parsed = JSON.parse(raw) as Partial<DemoDatabase>;
    if (parsed.version !== 1 || !Array.isArray(parsed.products) || !Array.isArray(parsed.categories) || !Array.isArray(parsed.orders) || !Array.isArray(parsed.enquiries)) {
      throw new Error("Corrupted demo database");
    }
    const snapshot = parsed as DemoDatabase;
    demoClientSnapshotRaw = raw;
    demoClientSnapshot = snapshot;
    return snapshot;
  } catch {
    const seeded = seedDatabase();
    const serialized = JSON.stringify(seeded);
    window.localStorage.setItem(DEMO_DB_KEY, serialized);
    demoClientSnapshotRaw = serialized;
    demoClientSnapshot = clone(seeded);
    return demoClientSnapshot;
  }
}

export function saveDemoDatabase(next: DemoDatabase): boolean {
  if (typeof window === "undefined") return false;
  try {
    const serialized = JSON.stringify(next);
    window.localStorage.setItem(DEMO_DB_KEY, serialized);
    demoClientSnapshotRaw = serialized;
    demoClientSnapshot = next;
    notify();
    return true;
  } catch {
    return false;
  }
}

export function updateDemoDatabase(
  updater: (database: DemoDatabase) => DemoDatabase
): boolean {
  const database = getDemoDatabase();
  return saveDemoDatabase(updater(clone(database)));
}

export function resetDemoDatabase(): DemoDatabase {
  const seeded = seedDatabase();
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(DEMO_AUTH_KEY);
    const serialized = JSON.stringify(seeded);
    window.localStorage.setItem(DEMO_DB_KEY, serialized);
    demoClientSnapshotRaw = serialized;
    demoClientSnapshot = clone(seeded);
    notify();
  }
  return clone(seeded);
}

export function subscribeDemoStore(listener: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handleCustom = () => listener();
  const handleStorage = (event: StorageEvent) => {
    if (event.key === DEMO_DB_KEY || event.key === DEMO_AUTH_KEY) listener();
  };
  window.addEventListener(DEMO_EVENT, handleCustom);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(DEMO_EVENT, handleCustom);
    window.removeEventListener("storage", handleStorage);
  };
}

export function isDemoAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(DEMO_AUTH_KEY) === "true";
}

export function demoLogin(email: string, password: string): boolean {
  if (typeof window === "undefined") return false;
  if (email.trim().toLowerCase() === "demo@lorelux.com" && password === "LoreLuxDemo123!") {
    window.localStorage.setItem(DEMO_AUTH_KEY, "true");
    notify();
    return true;
  }
  return false;
}

export function demoLogout() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(DEMO_AUTH_KEY);
  notify();
}

export function createDemoOrder(input: {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  deliveryLocation: string;
  additionalInstructions: string;
  products: DemoOrderProduct[];
}): DemoOrder | null {
  const database = getDemoDatabase();
  const totalQuantity = input.products.reduce((sum, item) => sum + item.quantity, 0);
  const timestamp = new Date().toISOString();
  const order: DemoOrder = {
    id: `order-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    orderReference: `LLX-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
    customerName: input.customerName,
    customerPhone: input.customerPhone,
    customerEmail: input.customerEmail,
    deliveryLocation: input.deliveryLocation,
    products: clone(input.products),
    quantity: totalQuantity,
    additionalInstructions: input.additionalInstructions,
    status: "Pending",
    adminNotes: "",
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  const saved = saveDemoDatabase({
    ...database,
    orders: [order, ...database.orders],
  });
  return saved ? order : null;
}

export function createDemoEnquiry(input: Omit<DemoEnquiry, "id" | "status" | "createdAt" | "updatedAt">): DemoEnquiry | null {
  const database = getDemoDatabase();
  const timestamp = new Date().toISOString();
  const enquiry: DemoEnquiry = {
    ...input,
    id: `enquiry-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    status: "New",
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  const saved = saveDemoDatabase({
    ...database,
    enquiries: [enquiry, ...database.enquiries],
  });
  return saved ? enquiry : null;
}

export function formatDemoPrice(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);
}

export async function compressBrowserImage(file: File): Promise<string> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Unsupported image type");
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("Image exceeds 8 MB");
  }

  const source = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Unable to read image"));
    reader.readAsDataURL(file);
  });

  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error("Unable to decode image"));
    element.src = source;
  });

  const maxWidth = 1400;
  const scale = Math.min(1, maxWidth / image.naturalWidth);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.naturalWidth * scale);
  canvas.height = Math.round(image.naturalHeight * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Image compression is unavailable");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.78);
}
