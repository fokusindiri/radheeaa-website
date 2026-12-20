import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND_INFO, NAV_ITEMS, WHATSAPP_URL } from "../data/siteData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll, { passive: true });
  }, []);

  const talkUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(
    "Halo Radheeaa, saya ingin konsultasi pembuatan website."
  )}`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#220E10]/95 backdrop-blur-md border-b border-[#FAF2E5]/10 shadow-soft"
          : "bg-[#220E10] backdrop-blur-sm border-b border-[#FAF2E5]/10"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="/" className="flex items-center gap-3 group">
          <img
            src={BRAND_INFO.logoPlaceholder}
            alt="Radheeaa logo"
            className="h-10 w-10 rounded-xl object-contain border border-[#FAF2E5]/15 bg-white p-1"
          />
          <span className="font-serif text-2xl font-semibold tracking-wide text-[#F3B8DB]">
            {BRAND_INFO.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F3B8DB]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[#FAF2E5] relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#F3B8DB] after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href={talkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF2E5] px-5 py-2.5 text-sm font-medium text-[#220E10] transition-all hover:-translate-y-0.5 hover:bg-white shadow-soft"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4 text-[#220E10]" />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#FAF2E5]/15 bg-[#FAF2E5]/10 text-[#F3B8DB]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#FAF2E5]/10 bg-[#220E10]/95 backdrop-blur-md px-5 py-5 space-y-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-[#F3B8DB] hover:bg-[#FAF2E5]/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href={talkUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF2E5] px-5 py-3 text-sm font-medium text-[#220E10]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4 text-[#220E10]" />
          </a>
        </div>
      )}
    </header>
  );
}
