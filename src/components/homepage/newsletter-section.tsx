"use client";

import { useState } from "react";
import { toast } from "@/components/ui/toast";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  function subscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success("Welcome to LORE LUX", { description: "You are now on our private list." });
    setEmail("");
  }

  return (
    <section className="section-padding bg-brown-dark">
      <div className="container-luxury">
        <div className="grid items-end gap-10 md:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="eyebrow text-champagne-light">The private list</p>
            <h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight text-ivory md:text-6xl">A considered letter from LORE LUX.</h2>
          </div>
          <div>
            <p className="mb-6 text-sm leading-7 text-ivory/60">Receive collection previews, styling notes and invitations to private releases.</p>
            <form onSubmit={subscribe} className="flex border-b border-ivory/35">
            <input
              type="email"
              required
              aria-label="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent py-4 text-sm text-ivory outline-none placeholder:text-ivory/40"
            />
              <button className="text-[0.68rem] font-semibold tracking-[0.14em] text-champagne uppercase">Subscribe</button>
          </form>
        </div>
      </div>
      </div>
    </section>
  );
}
