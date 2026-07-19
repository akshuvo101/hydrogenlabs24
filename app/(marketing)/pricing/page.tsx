import type { Metadata } from "next";
import Pricing from "@/components/sections/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Affordable and transparent pricing for Next.js websites, e-commerce stores and web applications.",
};

export default function PricingPage() {
  return <Pricing />;
}