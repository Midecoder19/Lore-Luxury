import { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalogue } from "@/components/products/shop-catalogue";

export const metadata: Metadata = {
  title: "Shop Luxury Wigs & Hair Extensions",
  description: "Browse LORE LUX luxury wigs and hair extensions by texture, length and collection.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory pt-20" />}>
      <ShopCatalogue />
    </Suspense>
  );
}
