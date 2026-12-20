import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ABOUT_HIGHLIGHTS, BRAND_INFO } from "../data/siteData";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7 space-y-5"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#220E10]/65">
            About
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#220E10]">
            Small Studio, Big Ideas.
          </h2>
          <p className="text-base leading-relaxed text-[#220E10]/80">
            Hai, Saya Laila personal web development studio yang berawal dari kecintaan terhadap
            teknologi. Saya percaya setiap bisnis memiliki cerita dan potensi yang layak ditampilkan
            secara profesional di dunia digital.
          </p>
          <p className="text-base leading-relaxed text-[#220E10]/80">
            Melalui pendekatan yang personal dan desain yang thoughtful, Saya membantu bisnis
            memiliki website yang bukan hanya indah dilihat, tetapi juga mudah digunakan.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-[16px] border border-[#220E10]/10 bg-white px-4 py-3 shadow-soft"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#220E10]" />
                <span className="text-sm font-medium text-[#220E10]">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-[24px] border border-[#220E10]/10 bg-gradient-to-br from-white to-[#FAF2E5] p-7 sm:p-8 shadow-card space-y-5">
            <div className="inline-flex rounded-full bg-[#F3B8DB]/45 px-3.5 py-1 text-xs font-semibold text-[#220E10]">
              Est. {BRAND_INFO.established} {BRAND_INFO.location}
            </div>
            <blockquote className="font-serif text-2xl italic leading-snug text-[#220E10]">
              &ldquo;{BRAND_INFO.tagline}&rdquo;
            </blockquote>
            <p className="text-sm leading-relaxed text-[#220E10]/75">
              Saya adalah seorang ibu rumah tangga yang memiliki ketertarikan besar
              terhadap teknologi dan sedang mengembangkan passion di bidang web development. Berawal
              dari rasa suka terhadap teknologi, Saya hadir untuk membantu para pemilik usaha
              memiliki website yang profesional, menarik, dan sesuai kebutuhan bisnis mereka.
            </p>
            <div className="border-t border-[#220E10]/10 pt-4 text-xs font-medium text-[#220E10]/70">
              Founder: <span className="font-semibold text-[#220E10]">{BRAND_INFO.founder}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}




