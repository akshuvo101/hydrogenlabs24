"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative py-28 overflow-hidden bg-background text-foreground">

      {/* 🔥 Background Glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-2xl" />

      <div className="max-w-4xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Ready to Build Your
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {" "}Next Project?
          </span>
        </motion.h2>

        <p className="mt-6 text-muted-foreground">
          Let’s turn your idea into a powerful digital product. I’ll help you
          design, build and launch your next big thing.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex justify-center gap-4 flex-wrap">

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
          >
            Start Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </Link>

          <Link
            href="/portfolio"
            className="px-8 py-4 rounded-lg border border-border hover:bg-muted transition"
          >
            View Work
          </Link>

        </div>
      </div>
    </section>
  );
}