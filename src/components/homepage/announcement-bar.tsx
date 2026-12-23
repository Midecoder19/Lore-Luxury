"use client";

import { Settings } from "@/types";

export function AnnouncementBar({ settings }: { settings?: Partial<Settings> }) {
  const announcement = settings?.announcementBar;

  if (!announcement) return null;

  return (
    <div className="bg-brown-dark px-5 py-2 text-center text-[10px] font-semibold tracking-[0.18em] text-ivory/90 uppercase">
      {announcement}
    </div>
  );
}
