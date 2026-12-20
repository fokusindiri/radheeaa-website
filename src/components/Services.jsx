import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { SERVICES, WHATSAPP_URL } from "../data/siteData";

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-white/45 border-y border-[#220E10]/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#220E10]">
            Website Solutions for Your Business
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="flex flex-col justify-between rounded-[24px] border border-[#220E10]/10 bg-white p-7 sm:p-9 shadow-card transition-all hover:-translate-y-1 hover:border-[#F3B8DB]"
            >
              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#220E10]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#220E10]/75">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-[#220E10]/85">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F3B8DB]/50 text-[#220E10]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#220E10]/10">
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(service.waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#220E10] px-6 py-3.5 text-sm font-semibold text-[#FAF2E5] transition-all hover:bg-[#220E10]/90 shadow-soft"
                >
                  <span>{service.cta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#F3B8DB]" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
