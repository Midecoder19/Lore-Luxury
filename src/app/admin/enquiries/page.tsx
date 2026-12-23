"use client";

import { useState } from "react";
import { Edit2, Trash2, Smartphone } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";
import { DemoEnquiryStatus } from "@/lib/demo-store";
import { formatDate } from "@/lib/utils";
import { toast } from "@/components/ui/toast";

const STATUSES: DemoEnquiryStatus[] = ["New", "Read", "Resolved"];

export default function EnquiriesPage() {
  const { database, update } = useDemoStore();
  const [search, setSearch] = useState("");
  const [viewingId, setViewingId] = useState("");
  const viewing = database.enquiries.find((item) => item.id === viewingId) || null;

  function updateStatus(id: string, status: DemoEnquiryStatus) {
    if (!update({ ...database, enquiries: database.enquiries.map((item) => item.id === id ? { ...item, status, updatedAt: new Date().toISOString() } : item) })) return toast.error("Could not update");
  }

  function remove(id: string) {
    if (!confirm("Delete this enquiry?")) return;
    if (!update({ ...database, enquiries: database.enquiries.filter((item) => item.id !== id) })) return toast.error("Could not delete");
    setViewingId("");
  }

  const filtered = database.enquiries.filter((item) =>
    item.fullName.toLowerCase().includes(search.toLowerCase()) ||
    item.subject.toLowerCase().includes(search.toLowerCase())
  );

  if (viewing) {
    return (
      <div className="container-luxury py-8">
        <button onClick={() => setViewingId("")} className="mb-6 text-sm">Back to enquiries</button>
        <div className="admin-card max-w-3xl p-6 md:p-8"><h1 className="font-serif text-3xl">Enquiry Details</h1><div className="mt-6 grid gap-6 md:grid-cols-2"><div><p className="font-semibold">{viewing.fullName}</p><p className="text-sm text-muted">{viewing.email}</p><p className="text-sm text-muted">{viewing.phone}</p></div><label className="text-sm">Status<select value={viewing.status} onChange={(event) => updateStatus(viewing.id, event.target.value as DemoEnquiryStatus)} className="luxury-input mt-2">{STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label></div><div className="mt-8"><p className="text-xs font-semibold uppercase text-muted">Subject</p><p className="mt-2">{viewing.subject}</p><p className="mt-6 whitespace-pre-wrap text-sm leading-7 text-muted">{viewing.message}</p></div><div className="mt-8 flex flex-wrap gap-3"><a href={database.settings.whatsappNumber ? `https://wa.me/${database.settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello ${viewing.fullName}, thank you for contacting LORE LUX.`)}` : "/contact"} target={database.settings.whatsappNumber ? "_blank" : undefined} rel="noopener noreferrer" className="luxury-button luxury-button-primary"><Smartphone className="h-4 w-4" /> WhatsApp</a><button onClick={() => remove(viewing.id)} className="luxury-button luxury-button-secondary"><Trash2 className="h-4 w-4" /> Delete</button></div></div>
      </div>
    );
  }

  return (
    <div className="container-luxury py-8"><div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Demo messages</p><h1 className="mt-3 font-serif text-4xl text-brown-dark">Customer Enquiries</h1></div><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search enquiries" className="luxury-input sm:w-64" /></div><div className="admin-card overflow-hidden"><div className="overflow-x-auto"><table className="admin-table"><thead><tr><th>Customer</th><th>Email</th><th>Subject</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>{filtered.map((item) => <tr key={item.id}><td className="font-semibold">{item.fullName}</td><td>{item.email}</td><td>{item.subject}</td><td>{item.status}</td><td>{formatDate(item.createdAt)}</td><td><div className="flex gap-2"><button onClick={() => setViewingId(item.id)} aria-label={`View ${item.fullName}`} className="p-2"><Edit2 className="h-4 w-4" /></button><button onClick={() => remove(item.id)} aria-label={`Delete enquiry from ${item.fullName}`} className="p-2"><Trash2 className="h-4 w-4" /></button></div></td></tr>) }{filtered.length === 0 && <tr><td colSpan={6} className="py-10 text-center text-muted">No demo enquiries found.</td></tr>}</tbody></table></div></div></div>
  );
}
