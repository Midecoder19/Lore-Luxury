"use client";

import Image from "next/image";

const TESTIMONIALS = [
  {
    name: "Adesua E.",
    location: "Lagos, Nigeria",
    text: "Absolutely in love with my bone straight wig. The quality is exceptional and the delivery was prompt. Highly recommend!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "Chioma N.",
    location: "Abuja, Nigeria",
    text: "The body wave wig exceeded my expectations. Soft, natural, and very easy to style. Worth every kobo.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
  {
    name: "Zainab A.",
    location: "Port Harcourt, Nigeria",
    text: "Outstanding customer service and premium hair quality. I will definitely be ordering again.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&q=80",
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-beige">
      <div className="container-luxury">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow">Notes from our clients</p>
          <h2 className="section-heading mt-5">Confidence, in her own words.</h2>
        </div>
        <div className="grid border-y border-brown/15 md:grid-cols-3">
          {TESTIMONIALS.map((t, index) => (
            <article key={t.name} className={`py-9 md:px-8 md:py-12 ${index > 0 ? "border-t border-brown/15 md:border-l md:border-t-0" : ""}`}>
              <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-champagne uppercase">0{index + 1}</p>
              <blockquote className="mt-6 font-serif text-xl leading-8 text-brown-dark">
                “{t.text}”
              </blockquote>
              <div className="mt-8 flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden">
                  <Image src={t.image} alt={t.name} fill sizes="40px" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-brown-dark">{t.name}</p>
                  <p className="text-[0.65rem] tracking-[0.1em] text-muted uppercase">{t.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
