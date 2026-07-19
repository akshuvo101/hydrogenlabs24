"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import BackgroundEffects from "./BackgroundEffects";
import TechStack from "./TechStack";
import FloatingCards from "./FloatingCards";
import Stats from "./Stats";

export default function Hero() {
  return (
    <section className="relative overflow-x-hidden bg-background py-14 text-foreground sm:py-16 lg:py-18 xl:py-20">
      <BackgroundEffects />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-2xl min-w-0 lg:mx-0"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 mt-10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-xl">
              <Sparkles className="h-2 w-2" />
              Premium Templates & Full-Stack Development
            </div>

            <h1 className="mt-6 text-[2rem] font-black leading-[1.05] tracking-tight sm:text-[2.6rem] lg:text-[2.8rem] xl:text-[3.05rem]">
              Build{" "}
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Beautiful Websites
              </span>{" "}
              That Actually{" "}
              <span className="text-primary">Convert</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Premium templates and custom web solutions built with Next.js,
              React, Node.js, MongoDB, Supabase and modern cloud technologies.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xl transition hover:scale-[1.02] sm:px-5 sm:py-3 sm:text-[0.95rem]"
              >
                Explore Templates
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 sm:h-5 sm:w-5" />
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-border bg-background/70 px-4 py-2.5 text-sm font-semibold backdrop-blur-xl transition hover:bg-muted sm:px-5 sm:py-3 sm:text-[0.95rem]"
              >
                Hire Webtila
              </Link>
            </div>

            <div className="mt-8">
              <TechStack />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full min-w-0 max-w-full sm:max-w-[560px] lg:max-w-[600px] xl:max-w-[640px]"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-blue-500/30 via-purple-500/25 to-pink-500/30 blur-3xl" />

            <div className="relative w-full overflow-hidden rounded-[1.5rem] border border-border/50 bg-white/5 shadow-[0_30px_90px_rgba(0,0,0,.24)] backdrop-blur-xl sm:rounded-[1.75rem]">
              <div className="aspect-[5/4] overflow-hidden sm:aspect-[4/3]">
                <Image
                  src="/hero.jpg"
                  alt="Webtila Premium Templates"
                  width={900}
                  height={700}
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                  className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
                />
              </div>

              <FloatingCards />
            </div>

            <div className="mt-4 sm:mt-6">
              <Stats />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}