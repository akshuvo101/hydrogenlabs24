import type { Metadata } from "next";
import About from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn more about Shuvo Dev, a professional Next.js developer specializing in modern, fast and scalable web applications and e-commerce solutions.",
};

export default function AboutPage() {
  return <About />;
}