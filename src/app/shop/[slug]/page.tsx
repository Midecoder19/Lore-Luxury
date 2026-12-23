"use client";

import { use } from "react";
import { useDemoStore } from "@/hooks/use-demo-store";
import { ProductDetailView } from "@/components/products/product-detail-view";

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { database } = useDemoStore();
  const product = database.products.find((item) => item.slug === slug && item.isPublished);
  if (!product) {
    return <main className="min-h-screen bg-ivory pt-40"><div className="container-luxury"><h1 className="font-serif text-4xl">Product unavailable</h1></div></main>;
  }
  const related = database.products
    .filter((item) => item.isPublished && item.id !== product.id)
    .slice(0, 4);
  return <ProductDetailView product={product} related={related} />;
}
