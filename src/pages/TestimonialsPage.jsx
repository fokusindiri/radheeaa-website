import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import ContactCta from "../components/ContactCta";
import Footer from "../components/Footer";

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-[#FAF2E5] text-[#220E10]">
      <Navbar />
      <main>
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10">
          <motion.a
            href="/"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#220E10]/70 hover:text-[#220E10] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </motion.a>
        </div>
        <Testimonials />
        <ContactCta />
      </main>
      <Footer />
    </div>
  );
}
