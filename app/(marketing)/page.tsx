import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Portfolio from "@/components/sections/portfolio";
import Pricing from "@/components/sections/pricing";
import CTA from "@/components/sections/cta";
import Testimonials from "@/components/sections/testimonials";
import Shop from "@/components/sections/shop";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Portfolio />
      <Testimonials/>
      <Shop />
      <Pricing />
      <CTA />
    </>
  );
}