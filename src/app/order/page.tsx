import { Metadata } from "next";
import { OrderForm } from "@/components/forms/order-form";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Order Enquiry — LORE LUX",
  description: "Send a personal LORE LUX order enquiry for availability, payment and delivery.",
  alternates: { canonical: "/order" },
};

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-ivory">
      <section className="page-hero border-b border-brown/10">
        <div className="container-luxury">
          <p className="eyebrow">Personal order enquiry</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_0.55fr] md:items-end">
            <h1 className="section-heading max-w-3xl">Let us arrange your perfect piece.</h1>
            <p className="text-sm leading-7 text-muted md:text-base">Share your preferred piece and delivery details. We will contact you to confirm availability and arrange payment and delivery.</p>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl">
            <Suspense fallback={null}><OrderForm /></Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
