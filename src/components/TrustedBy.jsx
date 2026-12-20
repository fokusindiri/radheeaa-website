import React from "react";
import { motion } from "framer-motion";
import { TRUSTED_BRANDS } from "../data/siteData";

function BrandCard({ brand }) {
  return (
    <div className="flex h-[120px] w-[150px] shrink-0 flex-col items-center justify-center gap-3 rounded-[18px] border border-[#220E10]/10 bg-white px-4 py-4 shadow-soft sm:h-[132px] sm:w-44">
      <div className="flex h-10 w-full items-center justify-center">
        <img
          src={brand.logo}
          alt={`${brand.name} logo`}
          className="max-h-10 w-auto max-w-full object-contain"
          loading="lazy"
          draggable="false"
        />
      </div>
      <span className="line-clamp-2 text-center text-xs font-medium leading-tight text-[#220E10]/80">
        {brand.name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, reverse = false, duration = 45 }) {
  return (
    <div className="flex overflow-hidden">
      <div
        className="flex w-max hover:[animation-play-state:paused]"
        style={{ animation: `${reverse ? "marquee-reverse" : "marquee"} ${duration}s linear infinite` }}
      >
        <div className="flex shrink-0 gap-4 pr-4">
          {items.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
        <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
          {items.map((brand) => (
            <BrandCard key={`${brand.id}-dup`} brand={brand} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TrustedBy() {
  const mid = Math.ceil(TRUSTED_BRANDS.length / 2);
  const topRow = TRUSTED_BRANDS.slice(0, mid);
  const bottomRow = TRUSTED_BRANDS.slice(mid);

  return (
    <section className="overflow-hidden border-y border-[#220E10]/10 bg-white/40 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <h2 className="font-serif text-3xl font-semibold text-[#220E10] sm:text-4xl">
            Trusted by Growing Brands
          </h2>
        </motion.div>
      </div>

      {/* 2 baris, bergerak otomatis berlawanan arah (slow motion) */}
      <div className="space-y-4">
        <MarqueeRow items={topRow} reverse duration={45} />
        <MarqueeRow items={bottomRow} duration={45} />
      </div>
    </section>
  );
}
