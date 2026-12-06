"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle,
  Clock,
  ArrowRight,
  Code2,
  BrainCircuit,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  "Business-focused web solutions",
  "Modern UI/UX and responsive design",
  "Scalable backend architecture",
  "Practical AI-powered integrations",
];

const capabilities = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Modern websites and custom web applications.",
  },
  {
    icon: BrainCircuit,
    title: "AI Integration",
    description: "Intelligent assistants and AI-powered features.",
  },
  {
    icon: Workflow,
    title: "Business Solutions",
    description: "Digital systems that simplify everyday workflows.",
  },
];

export default function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative py-28 bg-background text-foreground overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-muted/40 to-background" />
      <div className="absolute -top-40 -left-20 w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full" />
      <div className="absolute -bottom-40 -right-20 w-[400px] h-[400px] bg-pink-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 grid gap-16 md:grid-cols-2 items-center">

        {/* IMAGE SIDE */}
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
              src="/about.png"
              alt="Hydrogen Labs digital solutions and technology"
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
            <p className="text-sm text-muted-foreground">
              🚀 Our Focus
            </p>
            <p className="text-sm font-semibold">
              Technology That Solves Real Problems
            </p>
          </div>
        </motion.div>

        {/* CONTENT SIDE */}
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
              Engineering
              <span className="text-primary"> Digital </span>
              <br />
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Solutions for Growth
              </span>
            </h2>

            {/* Description with See More / See Less */}
            <div className="max-w-xl">
              <p className="text-muted-foreground leading-7">
                Hydrogen Labs is a digital agency focused on building modern
                websites, custom web applications, and intelligent AI-powered
                solutions.
                
                {showMore && (
                  <>
                    {" "}
                    We combine thoughtful design and practical technology
                    to help businesses improve their digital presence, serve
                    customers, and work more efficiently.
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={() => setShowMore((prev) => !prev)}
                aria-expanded={showMore}
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:opacity-80"
              >
                {showMore ? "See Less" : "See More"}

                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-300 ${
                    showMore ? "-rotate-90" : "rotate-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-4 backdrop-blur transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>

                <p className="text-sm font-medium">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-border bg-white/70 dark:bg-white/5 backdrop-blur-md p-5 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white group-hover:scale-110 transition">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="mt-4 text-sm font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Our Approach */}
          <div className="rounded-2xl border border-border bg-muted/30 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">
                Our Approach
              </h3>
            </div>

            <p className="text-sm leading-6 text-muted-foreground">
              Understand your goals, plan the right solution, build with
              purpose, and refine the experience around your needs.
            </p>
          </div>

          {/* CTA */}
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
            >
              Let&apos;s Build Together
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
