"use client";

import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { DemoProduct } from "@/lib/demo-store";

export function BestsellingProducts({ products }: { products: DemoProduct[] }) {
  return (
    <section className="section-padding bg-ivory">
      <div className="container-luxury">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The LORE LUX edit</p>
            <h2 className="section-heading mt-5">Most desired, most adored.</h2>
          </div>
          <Link href="/shop" className="text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase hover:text-champagne">Shop all pieces</Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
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
            <p className="col-span-full py-10 text-sm text-muted">The bestsellers edit will appear here once products are published.</p>
          )}
        </div>
      </div>
    </section>
  );
}
