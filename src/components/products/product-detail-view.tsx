"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ArrowUpRight, Check } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";
import { DemoProduct, formatDemoPrice } from "@/lib/demo-store";
import { ProductCard } from "@/components/products/product-card";
import { useDemoStore } from "@/hooks/use-demo-store";

export function ProductDetailView({
  product,
  related,
}: {
  product: DemoProduct;
  related: DemoProduct[];
}) {
  const { database } = useDemoStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const productUrl = `${
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL ||
        process.env.NEXT_PUBLIC_SITE_URL ||
        "http://localhost:3001"
  }/shop/${product.slug}`;
  const message = [
    "Hello, I am interested in purchasing the following wig:",
    "",
    `Product: ${product.name}`,
    `Length: ${product.length}`,
    `Price: ${formatDemoPrice(product.price)}`,
    `Quantity: ${quantity}`,
    `Product Link: ${productUrl}`,
    "",
    "Please let me know the availability and delivery details.",
  ].join("\n");
  const whatsappUrl = database.settings.whatsappNumber
    ? buildWhatsAppUrl(database.settings.whatsappNumber, message)
    : "/contact";

  return (
    <main className="min-h-screen bg-ivory">
      <section className="page-hero pb-10"><div className="container-luxury"><nav aria-label="Breadcrumb" className="text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase"><Link href="/">Home</Link><span className="mx-3 text-champagne">/</span><Link href="/shop">Shop</Link><span className="mx-3 text-champagne">/</span><span>{product.name}</span></nav></div></section>
      <section className="pb-20"><div className="container-luxury"><div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div><div className="relative aspect-[4/5] overflow-hidden bg-beige"><Image src={product.images[selectedImage] || "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=1200&q=88"} alt={product.name} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /></div><div className="mt-3 grid grid-cols-4 gap-3">{product.images.map((image, index) => <button key={`${image.slice(0, 20)}-${index}`} onClick={() => setSelectedImage(index)} aria-label={`View image ${index + 1}`} className={`relative aspect-square overflow-hidden border ${selectedImage === index ? "border-brown-dark" : "border-transparent"}`}><Image src={image} alt="" fill sizes="(max-width: 1024px) 25vw, 12vw" className="object-cover" /></button>)}</div></div>
        <div className="lg:pt-6"><p className="eyebrow">{database.categories.find((category) => category.slug === product.category)?.name || product.category}</p><h1 className="mt-5 font-serif text-4xl leading-tight text-brown-dark md:text-6xl">{product.name}</h1><div className="mt-6 flex items-baseline gap-3"><p className="font-serif text-2xl text-brown-dark">{formatDemoPrice(product.price)}</p>{product.compareAtPrice && <p className="text-sm text-muted line-through">{formatDemoPrice(product.compareAtPrice)}</p>}</div><p className="mt-7 max-w-xl text-sm leading-7 text-muted md:text-base">{product.description}</p><div className="mt-8 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase"><Check className="h-4 w-4 text-champagne" />{product.isAvailable ? `${product.stockQuantity} pieces available` : "Currently unavailable"}</div>
          <div className="mt-9 border-y border-brown/15 py-6"><div className="flex items-center justify-between"><p className="text-[0.68rem] font-semibold tracking-[0.14em] text-brown-dark uppercase">Quantity</p><div className="flex items-center border border-brown/20"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity" className="flex h-11 w-11 items-center justify-center"><Minus className="h-4 w-4" /></button><span className="w-11 text-center text-sm font-semibold">{quantity}</span><button onClick={() => setQuantity((value) => Math.min(product.stockQuantity || 1, value + 1))} aria-label="Increase quantity" className="flex h-11 w-11 items-center justify-center"><Plus className="h-4 w-4" /></button></div></div></div>
          <div className="mt-8 grid gap-3"><a href={whatsappUrl} target={database.settings.whatsappNumber ? "_blank" : undefined} rel="noopener noreferrer" className="luxury-button luxury-button-primary">Order via WhatsApp <ArrowUpRight className="h-4 w-4" /></a><Link href={`/order?product=${encodeURIComponent(product.id)}&quantity=${quantity}`} className="luxury-button luxury-button-secondary">Make an enquiry</Link></div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-brown/15 pt-8 text-sm">{[["Hair type", product.hairType],["Texture", product.texture],["Length", product.length],["Colour", product.colour],["Density", product.density],["Lace", product.laceType || "Not applicable"]].map(([label, value]) => <div key={label}><dt className="text-[0.62rem] font-semibold tracking-[0.12em] text-muted uppercase">{label}</dt><dd className="mt-1 text-brown-dark">{value}</dd></div>)}</dl>
        </div>
      </div></div></section>
      {related.length > 0 && <section className="section-padding border-t border-brown/10 bg-white"><div className="container-luxury"><h2 className="section-heading mb-10">You may also love.</h2><div className="grid grid-cols-2 gap-6 md:grid-cols-4">{related.map((item) => <ProductCard key={item.id} id={item.slug} name={item.name} price={item.price} texture={item.texture} length={item.length} image={item.images[0]} available={item.isAvailable} />)}</div></div></section>}
    </main>
  );
}
