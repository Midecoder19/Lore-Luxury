"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  headline?: string;
  description?: string;
}

export function HeroSection({ headline, description }: HeroProps) {
  return (
    <section className="overflow-hidden bg-ivory pt-20">
      <div className="grid min-h-[calc(100vh-5rem)] lg:grid-cols-[52%_48%]">
        <div className="container-luxury flex items-center py-16 lg:pr-12 lg:py-24">
          <div className="max-w-[41rem]">
            <p className="eyebrow">The art of luxury hair</p>
            <h1 className="display-heading mt-7 text-brown-dark">
              {headline || "Beauty begins with the crown you wear."}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted md:text-lg">
              {description || "Discover beautifully curated luxury hair designed to complement your individuality and elevate your confidence."}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className="luxury-button luxury-button-primary">
                Explore the collection <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="luxury-button luxury-button-secondary">
                Discover our story
              </Link>
            </div>
            <div className="mt-14 flex items-center gap-5 border-t border-brown/15 pt-5 text-[0.68rem] font-semibold tracking-[0.14em] text-muted uppercase">
              <span>Premium quality</span>
              <span className="h-px w-8 bg-champagne" />
              <span>Curated with care</span>
            </div>
          </div>
        </div>
        <div className="relative min-h-[32rem] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1400&q=88"
            alt="Elegant premium wig styling"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover object-[center_30%]"
          />
          <div className="absolute bottom-6 left-6 right-6 border border-ivory/40 bg-brown-dark/65 px-5 py-4 text-[0.65rem] tracking-[0.16em] text-ivory uppercase backdrop-blur-sm md:bottom-8 md:left-8 md:right-auto">
            LORE LUX — Hair with intention
          </div>
        </div>
      </div>
    </section>
  );
}
