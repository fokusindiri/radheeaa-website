import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "../data/siteData";

export default function ContactCta() {
  const ctaUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(
    "Halo Radheeaa, saya ingin memulai diskusi pembuatan website."
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#220E10] text-[#FAF2E5]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight text-white">
            Let&apos;s Build Something Beautiful Together.
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#FAF2E5]/80">
            Sudah siap membuat bisnis kamu terlihat lebih profesional? Ceritakan kebutuhan website
            kamu kepada kami.
          </p>
          <div className="pt-2">
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F3B8DB] px-7 py-4 text-sm sm:text-base font-semibold text-[#220E10] shadow-blush transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Start a Conversation</span>
            </a>
          </div>
          <p className="pt-2 text-xs sm:text-sm tracking-wide text-[#F3B8DB]">
            Let&apos;s turn your ideas into a digital experience.
          </p>
        </motion.div>
      </div>
    </section>
  );
}



