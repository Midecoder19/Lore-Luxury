"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/constants";
import { useDemoStore } from "@/hooks/use-demo-store";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { database } = useDemoStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-brown/10 bg-ivory/95 shadow-[0_8px_30px_rgba(48,35,29,0.04)] backdrop-blur-md"
          : "bg-ivory/80 backdrop-blur-sm"
      )}
    >
      <div className="container-luxury">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="shrink-0" aria-label="LORE LUX home">
            <span className="font-serif text-[1.45rem] font-semibold tracking-[0.16em] text-brown-dark">
              {database.settings.businessName}
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "relative py-2 text-[0.72rem] font-semibold tracking-[0.12em] text-brown-dark/75 uppercase transition-colors hover:text-brown-dark",
                  pathname === link.href && "text-brown-dark"
                )}
              >
                {link.name}
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px origin-left bg-champagne transition-transform",
                    pathname === link.href ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/shop"
              aria-label="Search the shop"
              className="hidden h-10 w-10 items-center justify-center text-brown-dark hover:text-champagne sm:flex"
            >
              <Search className="h-[1.1rem] w-[1.1rem]" />
            </Link>
            <Link
              href="/order"
              className="hidden items-center gap-2 border border-brown-dark px-4 py-2.5 text-[0.68rem] font-semibold tracking-[0.12em] text-brown-dark uppercase hover:bg-brown-dark hover:text-ivory sm:flex"
            >
              Order enquiry
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={() => setIsOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center text-brown-dark lg:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-brown/10 bg-ivory lg:hidden">
          <nav className="container-luxury py-6" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block border-b border-brown/10 py-4 font-serif text-2xl text-brown-dark"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/order"
              onClick={() => setIsOpen(false)}
              className="mt-6 flex h-12 items-center justify-center bg-brown-dark text-xs font-semibold tracking-[0.12em] text-ivory uppercase"
            >
              Start an order enquiry
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
