"use client";

import Link from "next/link";
import Image from "next/image";

export function PromotionalSection() {
  return (
    <section className="relative min-h-[36rem] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1600&q=88"
        alt="New luxury hair collection"
        fill
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />
      <div className="absolute inset-0 bg-brown-dark/45" />
      <div className="relative z-10 container-luxury flex min-h-[36rem] items-end py-16 md:items-center md:py-24">
        <div className="max-w-xl border-l border-champagne pl-6 text-ivory md:pl-9">
          <p className="eyebrow text-champagne-light">The new season edit</p>
          <h2 className="mt-6 font-serif text-4xl leading-tight text-ivory md:text-6xl">An effortless expression of luxury.</h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-ivory/75 md:text-base">Discover refined textures and considered finishes designed to move beautifully with you.</p>
          <Link href="/shop?sort=newest" className="luxury-button luxury-button-gold mt-8">Explore new arrivals</Link>
        </div>
      </div>
    </section>
  );
}
