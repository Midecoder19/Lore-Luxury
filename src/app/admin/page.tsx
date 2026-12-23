"use client";

import Link from "next/link";
import { Package, ShoppingBag, Clock, Mail, ArrowUpRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useDemoStore } from "@/hooks/use-demo-store";
import { resetDemoDatabase } from "@/lib/demo-store";

export default function AdminDashboard() {
  const { database } = useDemoStore();
  const stats = {
    totalProducts: database.products.length,
    availableProducts: database.products.filter((product) => product.isAvailable).length,
    soldOutProducts: database.products.filter((product) => !product.isAvailable).length,
    totalOrders: database.orders.length,
    pendingOrders: database.orders.filter((order) => order.status === "Pending").length,
    totalEnquiries: database.enquiries.length,
  };

  const cards = [
    { label: "Total products", value: stats.totalProducts, detail: "Demo catalogue", icon: Package },
    { label: "Available", value: stats.availableProducts, detail: "Ready to order", icon: ShoppingBag },
    { label: "Pending orders", value: stats.pendingOrders, detail: "Need attention", icon: Clock },
    { label: "Total orders", value: stats.totalOrders, detail: "Stored locally", icon: ShoppingBag },
    { label: "Enquiries", value: stats.totalEnquiries, detail: "Customer messages", icon: Mail },
    { label: "Sold out", value: stats.soldOutProducts, detail: "Stock unavailable", icon: Package },
  ];

  return (
    <div className="container-luxury py-8 md:py-10">
      <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[0.68rem] font-semibold tracking-[0.14em] text-champagne uppercase">Demo store overview</p>
          <h1 className="mt-3 font-serif text-4xl text-brown-dark">Good morning, LORE LUX.</h1>
          <p className="mt-2 text-sm text-muted">Local demo data is persisted in this browser.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/products" className="luxury-button luxury-button-primary">Add a product <ArrowUpRight className="h-4 w-4" /></Link>
          <button
            type="button"
            onClick={() => {
              if (confirm("Reset all local demo data to its initial state?")) resetDemoDatabase();
            }}
            className="luxury-button luxury-button-secondary"
          >
            Reset demo
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="admin-card p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">{card.label}</p>
                  <p className="mt-3 font-serif text-4xl text-brown-dark">{card.value}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center bg-beige text-brown-dark"><Icon className="h-4 w-4" /></div>
              </div>
              <p className="mt-5 text-xs text-muted">{card.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <section className="admin-card">
          <div className="flex items-center justify-between border-b border-brown/10 px-6 py-5">
            <div><h2 className="font-serif text-xl text-brown-dark">Recent orders</h2><p className="mt-1 text-xs text-muted">Latest demo customer enquiries</p></div>
            <Link href="/admin/orders" className="text-[0.68rem] font-semibold tracking-[0.12em] text-brown-dark uppercase hover:text-champagne">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead><tr><th>Reference</th><th>Customer</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {database.orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="font-semibold text-brown-dark">{order.orderReference}</td>
                    <td>{order.customerName}</td>
                    <td><span className="border border-champagne/30 bg-champagne/10 px-2 py-1 text-[0.68rem] text-brown-dark">{order.status}</span></td>
                    <td className="text-muted">{formatDate(order.createdAt)}</td>
                  </tr>
                ))}
                {database.orders.length === 0 && <tr><td colSpan={4} className="py-10 text-center text-muted">No orders yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <section className="admin-card">
          <div className="border-b border-brown/10 px-6 py-5">
            <h2 className="font-serif text-xl text-brown-dark">Recent enquiries</h2>
            <p className="mt-1 text-xs text-muted">Latest demo messages</p>
          </div>
          <div className="divide-y divide-brown/10">
            {database.enquiries.slice(0, 5).map((enquiry) => (
              <Link key={enquiry.id} href="/admin/enquiries" className="block px-6 py-5 hover:bg-[#FCFAF7]">
                <p className="text-sm font-semibold text-brown-dark">{enquiry.fullName}</p>
                <p className="mt-1 text-xs text-muted">{enquiry.subject}</p>
              </Link>
            ))}
            {database.enquiries.length === 0 && <p className="px-6 py-10 text-center text-sm text-muted">No enquiries yet.</p>}
          </div>
        </section>
      </div>
      <div className="mt-4 border border-champagne/30 bg-champagne/10 px-5 py-3 text-xs text-brown-dark">
        DEMO MODE — Data is stored only in this browser.
      </div>
    </div>
  );
}
