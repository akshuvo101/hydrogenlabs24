import dynamic from "next/dynamic";

import Hero from "@/components/sections/hero/Hero";
import Services from "@/components/sections/services";

const About = dynamic(() => import("@/components/sections/about"));

const Portfolio = dynamic(() => import("@/components/sections/portfolio"));

const Testimonials = dynamic(
  () => import("@/components/sections/testimonials"),
);

const Pricing = dynamic(() => import("@/components/sections/pricing"));

const FAQ = dynamic(() => import("@/components/sections/faq"));

const CTA = dynamic(() => import("@/components/sections/cta"));

const Contact = dynamic(() => import("@/components/sections/contact"));

export default function HomeSections() {
  return (
    <>
      <Hero />
      <Services featuredOnly />
      <About />
      <Portfolio preview />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}
