"use client";

import { ContactForm } from "@/components/forms/contact-form";
import { MapPin, Mail, Clock, ArrowUpRight } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";

export default function ContactPage() {
  const { database } = useDemoStore();
  const settings = database.settings;
  return (
    <main className="min-h-screen bg-ivory">
      <section className="page-hero border-b border-brown/10">
        <div className="container-luxury">
          <p className="eyebrow">Client care</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_0.55fr] md:items-end">
            <h1 className="section-heading max-w-3xl">We would love to hear from you.</h1>
            <p className="text-sm leading-7 text-muted md:text-base">Whether you need help choosing a piece or arranging a delivery, our team is ready to assist.</p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
            <aside>
              <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-champagne uppercase">Contact details</p>
              <div className="mt-8 space-y-8">
                <div className="flex gap-4 border-b border-brown/15 pb-7">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-champagne" />
                  <div><p className="text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase">Email</p><a href={`mailto:${settings.email}`} className="mt-2 block text-sm text-muted hover:text-brown-dark">{settings.email}</a></div>
                </div>
                <div className="flex gap-4 border-b border-brown/15 pb-7">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne" />
                  <div><p className="text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase">Location</p><p className="mt-2 text-sm text-muted">{settings.address}</p></div>
                </div>
                <div className="flex gap-4 border-b border-brown/15 pb-7">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-champagne" />
                  <div><p className="text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase">Opening hours</p><p className="mt-2 text-sm text-muted">{settings.openingHours}</p></div>
                </div>
              </div>
              <a href="/order" className="mt-10 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase hover:text-champagne">
                Prefer to place an order? <ArrowUpRight className="h-4 w-4" />
              </a>
            </aside>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
