import type { Metadata } from "next";

import HomeSections from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Hydrogen Labs | Technology & Digital Solutions",
  description:
    "Hydrogen Labs designs and builds accessible, high-performance websites, web applications, e-commerce experiences, and AI-powered solutions for growing businesses.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeSections />;
}