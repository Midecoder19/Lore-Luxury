"use client";

import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  texture: string;
  length: string;
  image: string;
  available: boolean;
  featured?: boolean;
}

export function ProductCard({ id, name, price, texture, length, image, available }: ProductCardProps) {
  return (
    <article className="group min-w-0">
      <Link href={`/shop/${id}`} className="relative block aspect-[4/5] overflow-hidden bg-beige">
        <Image
          src={image}
          alt={name}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {available === false && (
          <div className="absolute inset-0 flex items-center justify-center bg-brown-dark/30">
            <span className="bg-ivory px-4 py-2 text-[0.65rem] font-semibold tracking-[0.14em] text-brown-dark uppercase">Sold out</span>
          </div>
        )}
        <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center bg-ivory text-brown-dark opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
      <div className="pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg text-brown-dark md:text-xl">{name}</h3>
            <p className="mt-1 text-[0.68rem] tracking-[0.09em] text-muted uppercase">{texture} · {length}</p>
          </div>
          <p className="shrink-0 text-sm font-semibold text-brown-dark">{formatPrice(price)}</p>
        </div>
        <Link href={`/shop/${id}`} className="mt-3 inline-flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.12em] text-brown-dark uppercase hover:text-champagne">
          View details <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
