import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WHATSAPP_URL } from "../data/siteData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const startUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(
    "Halo Radheeaa, saya ingin memulai project website baru."
  )}`;

  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28">
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-[-6%] h-80 w-80 rounded-full bg-gradient-to-br from-[#F3B8DB]/45 to-white/30 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl space-y-6"
        >
          <motion.h1
            variants={itemVariants}
            className="font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-[#220E10] sm:text-6xl"
          >
            Website Profesional, Bisnis Lebih Mudah Ditemukan
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base leading-relaxed text-[#220E10]/80 sm:text-lg"
          >
            Hai.. Saya Laila as Web Developer sudah membantu bisnis dan brand berkembang melalui
            website profesional, modern, dan dirancang sesuai kebutuhan serta tujuan setiap bisnis.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={startUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#220E10] px-6 py-3.5 text-sm font-semibold text-[#FAF2E5] shadow-card transition-all hover:-translate-y-0.5 hover:bg-[#220E10]/95"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4 text-[#F3B8DB]" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
