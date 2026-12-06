import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Portfolio from "@/components/sections/portfolio";
import Pricing from "@/components/sections/pricing";
import CTA from "@/components/sections/cta";
import Testimonials from "@/components/sections/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services featuredOnly />
      <Portfolio preview />
      <Testimonials/>
      <Pricing />
      <CTA />
    </>
  );
}