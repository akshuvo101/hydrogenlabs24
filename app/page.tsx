import type { Metadata } from "next";

import HomeSections from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Webtila | Premium Web Templates & UI Kits",
  description:
  "Webtila provides premium web templates, custom website development, UI/UX design, SaaS solutions, and digital products for businesses and developers.",
};

export default function HomePage() {
  return <HomeSections />;
}