import React from "react";
import { BRAND_INFO } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-[#FAF2E5]/15 bg-[#220E10] text-[#FAF2E5]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-3">
          <div className="font-serif text-3xl font-semibold text-white">{BRAND_INFO.name}</div>
          <p className="text-sm text-[#FAF2E5]/75">{BRAND_INFO.tagline}</p>
          <p className="text-xs text-[#FAF2E5]/60">Lokasi: {BRAND_INFO.location}</p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="font-semibold text-[#F3B8DB] uppercase tracking-wider text-xs">
            Contact
          </h3>
          <p>
            Email:{" "}
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="underline decoration-[#F3B8DB]/60 hover:text-[#F3B8DB]"
            >
              {BRAND_INFO.email}
            </a>
          </p>
          <p>Operating hours: {BRAND_INFO.hours}</p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="font-semibold text-[#F3B8DB] uppercase tracking-wider text-xs">
            Social Media
          </h3>
          <p>
            Instagram:{" "}
            <a
              href="https://instagram.com/radheeaa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3B8DB]"
            >
              {BRAND_INFO.instagram}
            </a>
          </p>
          <p>
            Threads:{" "}
            <a
              href="https://www.threads.net/@radheeaa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3B8DB]"
            >
              {BRAND_INFO.threads}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-[#FAF2E5]/10 px-5 py-5 text-center text-xs text-[#FAF2E5]/60">
        Â© 2026 Radheeaa. All Rights Reserved.
      </div>
    </footer>
  );
}



