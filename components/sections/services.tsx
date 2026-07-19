"use client";

import Link from "next/link";
import {
  Globe,
  ShoppingCart,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Business Website",
    description:
      "Modern, fast and responsive business websites built with Next.js.",
    icon: Globe,
    features: ["SEO Optimized", "Responsive Design", "Fast Performance"],
  },
  {
    title: "E-Commerce Store",
    description:
      "Scalable online stores with payment integration and modern UI.",
    icon: ShoppingCart,
    features: ["Stripe Payment", "Admin Dashboard", "Product Management"],
  },
  {
    title: "Web Application",
    description:
      "Custom dashboards and full-stack web apps for modern businesses.",
    icon: LayoutDashboard,
    features: ["Authentication", "API Integration", "Database Ready"],
  },
];

export default function Services() {
  return (
    <section className="py-28 bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6">

        {/* 🔹 Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-primary font-medium mb-3">
            Solutions
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Solutions Designed
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {" "}
              For Growth
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground">
            Creating high-quality digital products and web solutions that empower
            businesses, startups, and creators worldwide.
          </p>
        </div>

        {/* 🔥 Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-border bg-muted/30 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl"
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 opacity-0 blur-xl transition duration-500 group-hover:opacity-20 group-hover:from-blue-500 group-hover:via-purple-500 group-hover:to-pink-500" />

                {/* Icon */}
                <div className="relative w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg">
                  <Icon className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-semibold">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-muted-foreground">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="mt-6 space-y-3 text-sm">
                  {service.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-muted-foreground"
                    >
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-primary font-medium group/link"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}