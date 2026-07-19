import type { Metadata } from "next";
import Shop from "@/components/sections/shop";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse premium Next.js templates including SaaS, e-commerce and portfolio designs. Ready-to-use digital products for fast business launch.",
};

export default function ShopPage() {
  return <Shop />;
}