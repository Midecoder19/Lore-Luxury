"use client";

import Image from "next/image";
import { Camera } from "lucide-react";

export function InstagramSection() {
  const images = [
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80",
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&q=80",
    "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=400&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80",
  ];

  return (
    <section className="section-padding bg-ivory">
      <div className="container-luxury">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="eyebrow">In the LORE LUX world</p>
            <h2 className="section-heading mt-5">Follow the story.</h2>
          </div>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase hover:text-champagne sm:flex">
            <Camera className="h-4 w-4" /> @loreluxhair
          </a>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
          {images.map((img, i) => (
            <div key={i} className="relative aspect-square overflow-hidden">
              <Image src={img} alt={`LORE LUX editorial look ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 16vw" className="object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
