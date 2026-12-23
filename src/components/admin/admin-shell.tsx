"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { demoLogout, isDemoAuthenticated } from "@/lib/demo-store";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Mail,
  Settings,
  Menu,
  LogOut,
  ExternalLink,
} from "lucide-react";

const navItems = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: Tags },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Enquiries", href: "/admin/enquiries", icon: Mail },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (pathname !== "/admin/login" && !isDemoAuthenticated()) {
      router.replace("/admin/login");
    }
  }, [pathname, router]);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  async function logout() {
    demoLogout();
    router.push("/admin/login");
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="px-7 py-7">
        <span className="font-serif text-xl tracking-[0.14em] text-brown-dark">LORE LUX</span>
        <span className="mt-1 block text-[0.62rem] font-semibold tracking-[0.16em] text-muted uppercase">Admin atelier</span>
      </Link>
      <nav className="flex-1 px-4 py-5" aria-label="Admin navigation">
        <p className="px-3 pb-3 text-[0.62rem] font-semibold tracking-[0.16em] text-muted/70 uppercase">Workspace</p>
        <div className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-brown-dark text-ivory"
                    : "text-muted hover:bg-beige hover:text-brown-dark"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
      <div className="border-t border-brown/10 p-4">
        <Link href="/" target="_blank" className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted hover:text-brown-dark">
          <ExternalLink className="h-4 w-4" /> View storefront
        </Link>
        <button onClick={logout} className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-muted hover:text-brown-dark">
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="admin-shell min-h-screen">
      <aside className="fixed inset-y-0 left-0 hidden w-[248px] border-r border-brown/10 bg-white lg:block">
        {sidebar}
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-brown-dark/30 lg:hidden" onClick={() => setMobileOpen(false)}>
          <aside className="h-full w-[280px] bg-white" onClick={(event) => event.stopPropagation()}>
            {sidebar}
          </aside>
        </div>
      )}
      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-brown/10 bg-[#F5F2ED]/95 px-5 backdrop-blur-sm md:px-8">
          <button onClick={() => setMobileOpen(true)} className="flex h-10 w-10 items-center justify-center text-brown-dark lg:hidden" aria-label="Open admin menu">
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-2 text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase sm:flex">
            <span className="h-2 w-2 rounded-full bg-champagne" />
            Store operations
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-semibold text-brown-dark">LORE LUX</p>
              <p className="text-[0.62rem] text-muted">Administrator</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center bg-brown-dark text-xs font-semibold text-ivory">LL</div>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
