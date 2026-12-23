"use client";

import { useState } from "react";
import { Edit2, ChevronLeft, Smartphone } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";
import { DemoOrderStatus, formatDemoPrice } from "@/lib/demo-store";
import { formatDate } from "@/lib/utils";
import { toast } from "@/components/ui/toast";

const STATUSES: DemoOrderStatus[] = ["Pending", "Contacted", "Confirmed", "Processing", "Ready for Delivery", "Delivered", "Cancelled"];

export default function OrdersPage() {
  const { database, update } = useDemoStore();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [viewingId, setViewingId] = useState("");
  const viewing = database.orders.find((order) => order.id === viewingId) || null;

  function updateStatus(orderId: string, status: DemoOrderStatus, adminNotes?: string) {
    const orders = database.orders.map((order) =>
      order.id === orderId
        ? { ...order, status, adminNotes: adminNotes ?? order.adminNotes, updatedAt: new Date().toISOString() }
        : order
    );
    if (!update({ ...database, orders })) return toast.error("Could not update order");
    toast.success("Order updated");
  }

  const filtered = database.orders.filter((order) =>
    (!statusFilter || order.status === statusFilter) &&
    (order.orderReference.toLowerCase().includes(search.toLowerCase()) || order.customerName.toLowerCase().includes(search.toLowerCase()))
  );

  if (viewing) {
    return (
      <div className="container-luxury py-8">
        <button onClick={() => setViewingId("")} className="mb-6 flex items-center gap-2 text-sm"><ChevronLeft className="h-4 w-4" /> Back to orders</button>
        <div className="admin-card max-w-3xl p-6 md:p-8">
          <div className="mb-8 flex flex-col gap-3 border-b border-brown/10 pb-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs text-muted">Order reference</p><h1 className="mt-2 font-serif text-3xl text-brown-dark">{viewing.orderReference}</h1></div><p className="text-xs text-muted">{formatDate(viewing.createdAt)}</p></div>
          <div className="grid gap-8 md:grid-cols-2"><div><h2 className="font-serif text-xl">Customer</h2><p className="mt-4 text-sm">{viewing.customerName}</p><p className="text-sm text-muted">{viewing.customerPhone}</p><p className="text-sm text-muted">{viewing.customerEmail || "No email"}</p></div><div><h2 className="font-serif text-xl">Delivery</h2><p className="mt-4 text-sm text-muted">{viewing.deliveryLocation}</p></div></div>
          <div className="mt-8"><h2 className="mb-4 font-serif text-xl">Products</h2>{viewing.products.map((product) => <div key={product.productId} className="flex justify-between border-b border-brown/10 py-4"><div><p className="font-semibold">{product.name}</p><p className="text-xs text-muted">Quantity: {product.quantity}</p></div><p>{formatDemoPrice(product.price * product.quantity)}</p></div>)}</div>
          {viewing.additionalInstructions && <div className="mt-8"><h2 className="font-serif text-xl">Instructions</h2><p className="mt-3 text-sm text-muted">{viewing.additionalInstructions}</p></div>}
          <div className="mt-8 grid gap-5 md:grid-cols-2"><label className="text-sm">Status<select value={viewing.status} onChange={(event) => updateStatus(viewing.id, event.target.value as DemoOrderStatus)} className="luxury-input mt-2">{STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label><label className="text-sm">Admin notes<textarea value={viewing.adminNotes} onChange={(event) => updateStatus(viewing.id, viewing.status, event.target.value)} rows={3} className="luxury-input mt-2" /></label></div>
          <a href={database.settings.whatsappNumber ? `https://wa.me/${database.settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello ${viewing.customerName}, your LORE LUX order ${viewing.orderReference} has been updated to ${viewing.status}.`)}` : "/contact"} target={database.settings.whatsappNumber ? "_blank" : undefined} rel="noopener noreferrer" className="luxury-button luxury-button-primary mt-8"><Smartphone className="h-4 w-4" /> Contact via WhatsApp</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container-luxury py-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Demo orders</p><h1 className="mt-3 font-serif text-4xl text-brown-dark">Order Management</h1></div><div className="flex gap-3"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search orders" className="luxury-input sm:w-64" /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="luxury-input sm:w-44"><option value="">All statuses</option>{STATUSES.map((status) => <option key={status}>{status}</option>)}</select></div></div>
      <div className="admin-card overflow-hidden"><div className="overflow-x-auto"><table className="admin-table"><thead><tr><th>Reference</th><th>Customer</th><th>Phone</th><th>Location</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>
        {filtered.map((order) => <tr key={order.id}><td className="font-semibold">{order.orderReference}</td><td>{order.customerName}</td><td>{order.customerPhone}</td><td>{order.deliveryLocation}</td><td>{order.status}</td><td>{formatDate(order.createdAt)}</td><td><button onClick={() => setViewingId(order.id)} aria-label={`View ${order.orderReference}`} className="p-2"><Edit2 className="h-4 w-4" /></button></td></tr>)}
        {filtered.length === 0 && <tr><td colSpan={7} className="py-10 text-center text-muted">No demo orders found.</td></tr>}
      </tbody></table></div></div>
    </div>
  );
}
