"use client";

import { useDemoStore } from "@/hooks/use-demo-store";
import { Smartphone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const { database } = useDemoStore();
  const href = database.settings.whatsappNumber
    ? buildWhatsAppUrl(database.settings.whatsappNumber, "Hello LORE LUX, I would like to make an enquiry.")
    : "/contact";

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="fixed bottom-6 right-6 z-40 bg-brown text-ivory w-14 h-14 rounded-full flex items-center justify-center shadow-xl shadow-brown/25 hover:bg-brown-dark transition-all transform hover:scale-105 focus:outline-none"
      aria-label="Order on WhatsApp"
    >
      <Smartphone className="w-6 h-6" />
      <span className="absolute right-16 bottom-2 bg-brown-dark text-ivory text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        Order on WhatsApp
      </span>
    </a>
  );
}
