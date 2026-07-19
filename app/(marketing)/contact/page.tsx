import type { Metadata } from "next";
import Contact from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch for your next project. Hire a professional Next.js developer for websites, apps and e-commerce solutions.",
};

export default function ContactPage() {
  return <Contact />;
}