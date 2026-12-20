import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/siteData";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white/45 border-y border-[#220E10]/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#220E10]">
            Kind Words from Our Clients
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="rounded-[24px] border border-[#220E10]/10 bg-white p-7 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3B8DB]/45 text-[#220E10]">
                  <Quote className="h-5 w-5" />
                </div>
                <p className="mt-5 font-serif text-2xl leading-snug text-[#220E10]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#220E10]/10 text-sm font-semibold text-[#220E10]">
                {item.brand}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



