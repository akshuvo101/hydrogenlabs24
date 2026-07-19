import type { Metadata } from "next";

import Services from "@/components/sections/services";
import About from "@/components/sections/about";
import Portfolio from "@/components/sections/portfolio";
import Testimonials from "@/components/sections/testimonials";
import Shop from "@/components/sections/shop";
import Pricing from "@/components/sections/pricing";
import FAQ from "@/components/sections/faq";
import CTA from "@/components/sections/cta";
import Contact from "@/components/sections/contact";
import Hero from "@/components/sections/hero/Hero";

export const metadata: Metadata = {
  title: "Webtila | Premium Web Templates & UI Kits",
  description:
  "Webtila provides premium web templates, custom website development, UI/UX design, SaaS solutions, and digital products for businesses and developers.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <Testimonials />
      <Shop />
      <Pricing />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}