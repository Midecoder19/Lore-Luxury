"use client";

import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { DemoProduct } from "@/lib/demo-store";

export function NewArrivals({ products }: { products: DemoProduct[] }) {
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Recently arrived</p>
            <h2 className="section-heading mt-5">Freshly curated for you.</h2>
          </div>
          <Link href="/shop?sort=newest" className="text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase hover:text-champagne">
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.slug}
              name={product.name}
              price={product.price}
              texture={product.texture}
              length={product.length}
              image={product.images[0]}
              available={product.isAvailable}
            />
          ))}
          {products.length === 0 && (
            <p className="col-span-full py-10 text-sm text-muted">New arrivals will appear here once products are published.</p>
          )}
        </div>
      </div>
    </section>
  );
}
