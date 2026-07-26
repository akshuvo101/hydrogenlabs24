"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative py-28 bg-background text-foreground overflow-hidden">

      {/* 🌌 Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-muted/40 to-background" />
      <div className="absolute -top-40 -left-20 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full" />
      <div className="absolute -bottom-40 -right-20 w-[400px] h-[400px] bg-pink-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 grid gap-16 md:grid-cols-2 items-center">

        {/* 🔹 IMAGE SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-10 blur-2xl" />

          {/* Image */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-muted/30 backdrop-blur-xl shadow-xl">
            <Image
              src="/about.webp"
              alt="About Webtila"
              width={700}
              height={550}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={80}
              className="object-cover w-full h-full transition duration-500 hover:scale-105"
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-6 bg-background/80 backdrop-blur-xl border border-border px-4 py-3 rounded-xl shadow-lg">
            <p className="text-sm text-muted-foreground">🚀 Focus</p>
            <p className="text-sm font-semibold">High Conversion Websites</p>
          </div>
        </motion.div>

        {/* 🔹 CONTENT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-4 py-2 text-sm font-medium text-primary backdrop-blur">
            🚀 Who We Are
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Building  <span className="text-primary">high-converting</span> <br />
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                digital experiences
              </span>
            </h2>

            <p className="text-muted-foreground max-w-xl">
              Webtila delivers premium web templates, UI kits, and custom web development services designed to help businesses launch faster, grow online, and create exceptional digital experiences.
            </p>
          </div>

          {/* Features */}
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "High-performance websites",
              "SEO & conversion optimized",
              "Modern UI/UX design",
              "Scalable architecture",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-4 backdrop-blur transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: Briefcase, value: "20+", label: "Projects" },
              { icon: Star, value: "100%", label: "Satisfaction" },
              { icon: Clock, value: "2+", label: "Years Experience" },
            ].map((stat, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-border bg-white/70 dark:bg-white/5 backdrop-blur-md p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex justify-center mb-3">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white group-hover:scale-110 transition">
                    <stat.icon className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
            >
             Let's Build Together
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}