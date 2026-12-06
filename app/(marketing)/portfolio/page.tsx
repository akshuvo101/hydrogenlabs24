
import type { Metadata } from "next";
import Portfolio from "@/components/sections/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore selected Hydrogen Labs projects and case studies across e-commerce, student wellbeing, and travel.",
};

export default function PortfolioPage() {
  return (
    <main className="pt-20">
      <Portfolio />
    </main>
  );
}