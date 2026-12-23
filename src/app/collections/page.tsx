"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";

export default function CollectionsPage() {
  const { database } = useDemoStore();
  const active = database.categories.filter((category) => category.isActive);

  return (
    <main className="min-h-screen bg-ivory">
      <section className="page-hero border-b border-brown/10">
        <div className="container-luxury">
          <p className="eyebrow">The complete edit</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_0.55fr] md:items-end">
            <h1 className="section-heading max-w-3xl">A collection for every version of you.</h1>
            <p className="text-sm leading-7 text-muted md:text-base">Discover textures selected for movement, finish and the quiet confidence of a beautifully considered crown.</p>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {active.map((category) => (
              <Link key={category.id} href={`/shop?category=${category.slug}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-beige">
                  <Image src={category.image || "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1000&q=88"} alt={`${category.name} luxury hair collection`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center bg-ivory text-brown-dark"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
                <div className="mt-5"><h2 className="font-serif text-2xl text-brown-dark">{category.name}</h2><p className="mt-2 text-sm text-muted">{category.description || `Explore the ${category.name.toLowerCase()} edit.`}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
