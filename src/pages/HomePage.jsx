import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustedBy from "../components/TrustedBy";
import Portfolio from "../components/Portfolio";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import ContactCta from "../components/ContactCta";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF2E5] text-[#220E10]">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Portfolio />
        <Services />
        <Testimonials />
        <ContactCta />
      </main>
      <Footer />
    </div>
  );
}
