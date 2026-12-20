import React from "react";
import { MotionConfig } from "framer-motion";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import PortfolioPage from "./pages/PortfolioPage";
import TestimonialsPage from "./pages/TestimonialsPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  let page = <HomePage />;
  if (path === "/about") page = <AboutPage />;
  if (path === "/services") page = <ServicesPage />;
  if (path === "/portfolio") page = <PortfolioPage />;
  if (path === "/testimonials") page = <TestimonialsPage />;
  if (path === "/contact") page = <ContactPage />;

  return <MotionConfig reducedMotion="user">{page}</MotionConfig>;
}
