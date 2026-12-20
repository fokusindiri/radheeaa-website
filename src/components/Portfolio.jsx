import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "../data/siteData";

const OTHER_PROJECTS = [
  { name: "Jadi Silih", image: "/assets/portfolio/jadi-silih.png" },
  { name: "ARD Juicery", image: "/assets/portfolio/ard-juicerybawah.png" },
  { name: "Ayam Goreng Bang Awal", image: "/assets/portfolio/ayam-awalbawah.png" },
  { name: "Ayam Rujak Mahira", image: "/assets/portfolio/mahira-bawah.png" },
  { name: "Ayyosando", image: "/assets/portfolio/saayyosando-bawah.png" },
  { name: "Binar", image: "/assets/portfolio/binar-bawah.png" },
  { name: "Coconich", image: "/assets/portfolio/coconich-bawah.png" },
  { name: "Dapur Mak Enon", image: "/assets/portfolio/enon-bawah.png" },
  { name: "Project SEJ", image: "/assets/portfolio/sej-bawah.png" },
  { name: "Ruang Rasa", image: "/assets/portfolio/ruang-bawah.png" },
];

export default function Portfolio() {
  const [showOthers, setShowOthers] = useState(false);

  return (
    <section id="portfolio" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#220E10]">
            Project website yang saya kerjakan dengan berbagai brand.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group flex flex-col rounded-[24px] border border-[#220E10]/10 bg-white p-3.5 shadow-card transition-all hover:-translate-y-1 hover:border-[#F3B8DB]"
            >
              <div className="rounded-[18px] border border-[#220E10]/10 bg-[#FAF2E5] overflow-hidden">
                <div className="flex items-center gap-1.5 border-b border-[#220E10]/10 bg-white/80 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#F3B8DB]" />
                  <span className="h-2 w-2 rounded-full bg-[#220E10]/20" />
                  <span className="h-2 w-2 rounded-full bg-[#220E10]/10" />
                </div>
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.name} mockup placeholder`}
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between px-2 pt-5 pb-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#220E10]/55">
                    {project.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#220E10]">
                    {project.name}
                  </h3>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#220E10] px-4 py-2.5 text-sm font-semibold text-[#F3B8DB] transition-colors hover:bg-[#220E10]/90"
                >
                  <span>View Website</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShowOthers((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full bg-[#220E10] px-6 py-3 text-sm font-semibold text-[#F3B8DB] transition-all hover:bg-[#220E10]/90 shadow-soft"
          >
            <span>Project Lainnya</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${showOthers ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {showOthers && (
          <motion.div
            key="other-projects"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-10 flex overflow-hidden">
              <div
                className="flex w-max hover:[animation-play-state:paused]"
                style={{ animation: "marquee 45s linear infinite" }}
              >
                <div className="flex shrink-0 items-center gap-4 pr-4">
                  {OTHER_PROJECTS.map((project) => (
                    <div
                      key={project.image}
                      className="h-52 w-80 shrink-0 sm:h-60 sm:w-96"
                    >
                      <img
                        src={project.image}
                        alt={project.name}
                        className="h-full w-full object-contain"
                        loading="lazy"
                        draggable="false"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex shrink-0 items-center gap-4 pr-4" aria-hidden="true">
                  {OTHER_PROJECTS.map((project) => (
                    <div
                      key={`${project.image}-dup`}
                      className="h-52 w-80 shrink-0 sm:h-60 sm:w-96"
                    >
                      <img
                        src={project.image}
                        alt=""
                        className="h-full w-full object-contain"
                        loading="lazy"
                        draggable="false"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
