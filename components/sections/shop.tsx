"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ShoppingCart,
  Sparkles,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import BuyButton from "@/components/shop/buy-button";

const products = [
  {
    title: "Restaurant Website Template",
    price: 29,
    image: "/restaurant-site.webp",
    slug: "restaurant-template",
    badge: "🔥 Popular",
    preview: "https://restaurant-site-red.vercel.app",
  },
  {
    title: "E-commerce Template",
    price: 49,
    image: "/e-commerce.webp",
    slug: "ecommerce-template",
    badge: "🚀 Best Seller",
    preview: "https://e-commerce-site-khaki-two.vercel.app",
  },
  {
    title: "Smart HealthHub Template",
    price: 19,
    image: "/smart-health-hub.webp",
    slug: "smart-healthhub-template",
    badge: "✨ New",
    preview: "https://smart-health-hub-woad.vercel.app",
  },
];

export default function Shop() {
  return (
    <section className="relative py-24 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/90 to-background" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 text-purple-500 text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            Digital Products
          </div>

          <h2 className="text-3xl md:text-5xl font-bold">
            Premium{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Templates
            </span>
          </h2>

          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Ready-to-use high-performance templates crafted for developers,
            startups, and businesses.
          </p>

        </div>

        {/* Products */}
        <div className="grid md:grid-cols-3 gap-10">

          {products.map((product, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-2xl border border-border bg-white/70 dark:bg-white/5 backdrop-blur-xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >

              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden">

                {/* Badge */}
                <div className="absolute top-4 left-4 z-20 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-3 py-1 text-xs text-white">
                  {product.badge}
                </div>

                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col items-center justify-center gap-4">

                  <Link
                    href={product.preview}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-lg bg-white text-black px-5 py-3 font-medium hover:scale-105 transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Preview
                  </Link>

                  <Link
                    href={`/shop/${product.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-white text-white px-5 py-3 hover:bg-white hover:text-black transition"
                  >
                    <ArrowRight className="w-4 h-4" />
                    View Details
                  </Link>

                </div>

              </div>

              {/* CONTENT */}
              <div className="p-6">

                <h3 className="text-xl font-semibold">
                  {product.title}
                </h3>

                {/* Optional Rating */}
                <div className="flex items-center gap-1 mt-2 text-yellow-500 text-sm">
                  ★★★★★
                  <span className="text-muted-foreground ml-2">
                    (5.0)
                  </span>
                </div>

                <p className="mt-3 text-2xl font-bold text-primary">
                  ${product.price}
                </p>

                {/* Buy */}
                <div className="mt-6">
                  <BuyButton product={product} />
                </div>

              </div>

            </motion.div>
          ))}

        </div>

        {/* CTA */}
        <div className="text-center mt-20">

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-8 py-3 text-white font-medium hover:opacity-90 transition"
          >
            Browse All Products
            <ShoppingCart className="w-4 h-4" />
          </Link>

        </div>

      </div>

    </section>
  );
}