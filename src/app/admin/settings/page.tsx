"use client";

import { FormEvent, useState } from "react";
import { useDemoStore } from "@/hooks/use-demo-store";
import { DemoSettings } from "@/lib/demo-store";
import { toast } from "@/components/ui/toast";

export default function SettingsPage() {
  const { database, update } = useDemoStore();
  const [form, setForm] = useState<DemoSettings>(database.settings);


  function setField<K extends keyof DemoSettings>(key: K, value: DemoSettings[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.businessName.trim() || !form.email.trim()) return toast.error("Business name and email are required");
    if (!update({ ...database, settings: form })) return toast.error("Could not save demo settings");
    toast.success("Demo settings saved");
  }

  return (
    <div className="container-luxury py-8">
      <div className="mb-8"><p className="eyebrow">Demo configuration</p><h1 className="mt-3 font-serif text-4xl text-brown-dark">Website Settings</h1><p className="mt-2 text-sm text-muted">Changes are stored locally and appear immediately across the demo.</p></div>
      <form onSubmit={submit} className="admin-card max-w-4xl p-6 md:p-8">
        <h2 className="mb-5 font-serif text-2xl">Business information</h2>
        <div className="grid gap-5 md:grid-cols-2"><label className="text-sm">Business name<input value={form.businessName} onChange={(event) => setField("businessName", event.target.value)} className="luxury-input mt-2" /></label><label className="text-sm">WhatsApp number<input value={form.whatsappNumber} onChange={(event) => setField("whatsappNumber", event.target.value)} className="luxury-input mt-2" placeholder="2348012345678" /></label><label className="text-sm">Phone<input value={form.phone} onChange={(event) => setField("phone", event.target.value)} className="luxury-input mt-2" /></label><label className="text-sm">Email<input type="email" value={form.email} onChange={(event) => setField("email", event.target.value)} className="luxury-input mt-2" /></label><label className="text-sm md:col-span-2">Address<input value={form.address} onChange={(event) => setField("address", event.target.value)} className="luxury-input mt-2" /></label><label className="text-sm md:col-span-2">Store description<textarea value={form.description} onChange={(event) => setField("description", event.target.value)} rows={3} className="luxury-input mt-2" /></label></div>
        <h2 className="mb-5 mt-8 font-serif text-2xl">Social and homepage</h2>
        <div className="grid gap-5 md:grid-cols-2"><label className="text-sm">Instagram URL<input value={form.socialLinks.instagram} onChange={(event) => setForm((current) => ({ ...current, socialLinks: { ...current.socialLinks, instagram: event.target.value } }))} className="luxury-input mt-2" /></label><label className="text-sm">Facebook URL<input value={form.socialLinks.facebook} onChange={(event) => setForm((current) => ({ ...current, socialLinks: { ...current.socialLinks, facebook: event.target.value } }))} className="luxury-input mt-2" /></label><label className="text-sm">TikTok URL<input value={form.socialLinks.tiktok} onChange={(event) => setForm((current) => ({ ...current, socialLinks: { ...current.socialLinks, tiktok: event.target.value } }))} className="luxury-input mt-2" /></label><label className="text-sm">Opening hours<input value={form.openingHours} onChange={(event) => setField("openingHours", event.target.value)} className="luxury-input mt-2" /></label><label className="text-sm md:col-span-2">Announcement bar<input value={form.announcementBar} onChange={(event) => setField("announcementBar", event.target.value)} className="luxury-input mt-2" /></label><label className="text-sm md:col-span-2">Hero headline<input value={form.homepageContent.heroHeadline} onChange={(event) => setForm((current) => ({ ...current, homepageContent: { ...current.homepageContent, heroHeadline: event.target.value } }))} className="luxury-input mt-2" /></label><label className="text-sm md:col-span-2">Hero description<textarea value={form.homepageContent.heroDescription} onChange={(event) => setForm((current) => ({ ...current, homepageContent: { ...current.homepageContent, heroDescription: event.target.value } }))} rows={3} className="luxury-input mt-2" /></label></div>
        <button type="submit" className="luxury-button luxury-button-primary mt-8 w-full">Save demo settings</button>
      </form>
    </div>
  );
}
