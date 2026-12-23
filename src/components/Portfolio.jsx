import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, X, ZoomIn } from "lucide-react";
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
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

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
            <span className="block sm:inline">Project website yang</span>{" "}
            <span className="block sm:inline">saya kerjakan dengan berbagai brand.</span>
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
                    alt={`${project.name} preview`}
                    className="h-52 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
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
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-4">
              <p className="text-center text-sm text-[#220E10]/65">
                Klik gambar untuk melihat tampilan lengkap.
              </p>
            </div>

            <div className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
                {OTHER_PROJECTS.map((project, idx) => (
                  <motion.button
                    key={project.image}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                    onClick={() => setActiveProject(project)}
                    className="group relative aspect-[4/5] w-full overflow-hidden rounded-[18px] border border-[#220E10]/10 bg-white shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3B8DB]"
                    aria-label={`Lihat gambar ${project.name} lebih jelas`}
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                      fetchPriority={idx < 4 ? "low" : "low"}
                      draggable="false"
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#220E10]/70 via-[#220E10]/5 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-3.5">
                      <span className="text-left text-[13px] font-semibold leading-tight text-[#FAF2E5] drop-shadow-sm sm:text-sm">
                        {project.name}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAF2E5]/90 text-[#220E10] shadow-soft">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#220E10]/70 p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Preview ${activeProject.name}`}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#FAF2E5] shadow-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#220E10]/10 bg-white/70 px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-semibold text-[#220E10] sm:text-xl">
                    {activeProject.name}
                  </p>
                  <p className="text-xs text-[#220E10]/60">Tampilan lengkap website</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#220E10]/10 bg-white text-[#220E10] transition-colors hover:bg-[#220E10] hover:text-[#FAF2E5]"
                  aria-label="Tutup preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="overflow-auto bg-[#FAF2E5] p-3 sm:p-4">
                <img
                  src={activeProject.image}
                  alt={`Tampilan lengkap ${activeProject.name}`}
                  className="mx-auto h-auto max-h-[75vh] w-full rounded-[14px] object-contain bg-white"
                  decoding="async"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
