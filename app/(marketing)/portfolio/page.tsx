import type { Metadata } from "next";
import Portfolio from "@/components/sections/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore my portfolio of modern websites, e-commerce platforms and web applications built with Next.js.",
};

export default function PortfolioPage() {
  return <Portfolio />;
}