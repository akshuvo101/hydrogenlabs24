import type { Metadata } from "next";
import Services from "@/components/sections/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Professional web development services including Next.js websites, e-commerce stores and modern web applications.",
};

export default function ServicesPage() {
  return <Services />;
}