import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story — LORE LUX",
  description: "Discover the story, philosophy and quality commitment behind LORE LUX.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-ivory">
      <section className="page-hero">
        <div className="container-luxury">
          <p className="eyebrow">Our story</p>
          <h1 className="display-heading mt-6 max-w-5xl text-brown-dark">Hair, considered with intention.</h1>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-luxury">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="relative aspect-[5/4] overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1400&q=88" alt="LORE LUX editorial hair portrait" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
            </div>
            <div className="lg:pb-10">
              <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-champagne uppercase">The beginning</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight text-brown-dark">Luxury should feel personal.</h2>
              <p className="mt-6 text-sm leading-8 text-muted md:text-base">LORE LUX was created for women who understand that beauty is not only seen; it is felt. Our collections are shaped by a desire to make premium hair feel effortless, considered and entirely your own.</p>
              <p className="mt-5 text-sm leading-8 text-muted md:text-base">Every piece is selected with attention to texture, movement and finish, so your hair can support the confidence you carry into every room.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-luxury">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">Our philosophy</p>
              <h2 className="section-heading mt-5">The details make the difference.</h2>
            </div>
            <div className="grid gap-px bg-brown/15 sm:grid-cols-2">
              {[
                ["Our mission", "To make premium hair accessible through thoughtful curation, honest guidance and a deeply personal client experience."],
                ["Our vision", "To become a trusted luxury hair destination recognised for quality, integrity and quiet sophistication."],
                ["Quality commitment", "We select pieces for softness, longevity and natural movement, with care given to every detail from texture to finish."],
                ["Client care", "From selection to delivery, every conversation is handled with warmth, clarity and respect for your individual needs."],
              ].map(([title, copy]) => (
                <div key={title} className="bg-white p-8">
                  <h3 className="font-serif text-2xl text-brown-dark">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-brown-dark">
        <div className="container-luxury flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-champagne-light">Begin your edit</p>
            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-tight text-ivory md:text-6xl">Find the piece that feels entirely yours.</h2>
          </div>
          <Link href="/shop" className="luxury-button luxury-button-gold">Explore the collection</Link>
        </div>
      </section>
    </main>
  );
}
