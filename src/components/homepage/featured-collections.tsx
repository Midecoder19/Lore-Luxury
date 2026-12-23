"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";

export function FeaturedCollections() {
  const { database } = useDemoStore();
  const active = database.categories.filter((category) => category.isActive).slice(0, 4);
  return (
    <section className="section-padding bg-white">
      <div className="container-luxury">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Curated for every expression</p>
            <h2 className="section-heading mt-5 max-w-2xl">Collections that feel distinctly yours.</h2>
          </div>
          <Link href="/collections" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase hover:text-champagne">
            View all collections <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:grid-rows-2">
          {active.map((collection, index) => (
            <Link
              key={collection.slug}
              href={`/shop?category=${collection.slug}`}
              className={`group relative min-h-[22rem] overflow-hidden ${
                index === 0 ? "md:col-span-7 md:row-span-2" :
                index === 1 ? "md:col-span-5" :
                "md:col-span-5"
              }`}
            >
              <Image
                src={collection.image || "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80"}
                alt={collection.name}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                fill
                sizes={index === 0 ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 42vw"}
              />
              <div className="absolute inset-0 bg-brown-dark/20 transition-colors group-hover:bg-brown-dark/35" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ivory md:p-8">
                <div>
                  <p className="text-[0.62rem] font-semibold tracking-[0.16em] uppercase">
                    {database.products.filter((product) => product.isPublished && product.category === collection.slug).length} pieces
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-ivory">{collection.name}</h3>
                </div>
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
