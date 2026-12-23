"use client";

import Link from "next/link";
import { ArrowUpRight, Camera, Share2, Music2, Mail, MapPin, Clock } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";

export function Footer() {
  const { database } = useDemoStore();
  const settings = database.settings;
  const socials = [
    { name: "Instagram", href: settings.socialLinks.instagram || "https://instagram.com", icon: Camera },
    { name: "Facebook", href: settings.socialLinks.facebook || "https://facebook.com", icon: Share2 },
    { name: "TikTok", href: settings.socialLinks.tiktok || "https://tiktok.com", icon: Music2 },
  ];

  return (
    <footer className="bg-brown-dark text-ivory">
      <div className="container-luxury py-16 md:py-20">
        <div className="grid gap-12 border-b border-ivory/15 pb-14 lg:grid-cols-[1.35fr_0.65fr_0.65fr_1fr]">
          <div className="max-w-md">
            <p className="font-serif text-[1.75rem] tracking-[0.14em]">{settings.businessName}</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/60">
              {settings.description}
            </p>
            <div className="mt-8 flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory/70 hover:border-champagne hover:text-champagne"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold tracking-[0.16em] text-champagne uppercase">Explore</h2>
            <ul className="mt-5 space-y-3">
              {[{ name: "Shop", href: "/shop" }, { name: "Collections", href: "/collections" }, { name: "Our Story", href: "/about" }].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-ivory/65 hover:text-ivory">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold tracking-[0.16em] text-champagne uppercase">Client Care</h2>
            <ul className="mt-5 space-y-3">
              <li><Link href="/contact" className="text-sm text-ivory/65 hover:text-ivory">Contact</Link></li>
              <li><Link href="/order" className="text-sm text-ivory/65 hover:text-ivory">Order enquiry</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold tracking-[0.16em] text-champagne uppercase">Visit & contact</h2>
            <div className="mt-5 space-y-4 text-sm text-ivory/65">
              <p className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0" />{settings.email || "Email not configured"}</p>
              <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{settings.address || "Address not configured"}</p>
              <p className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0" />{settings.openingHours || "Opening hours not configured"}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-[0.68rem] tracking-[0.08em] text-ivory/45 uppercase md:flex-row md:items-center md:justify-between">
          <p>© 2026 LORE LUX. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Luxury hair, made personal.</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </footer>
  );
}
