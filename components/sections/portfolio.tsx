"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { GiThunderBlade } from "react-icons/gi";

const projects = [
  {
    title: "Modern E-Commerce",
    image: "/e-commerce.webp",
    description:
      "Full-featured e-commerce platform with high conversion UX and blazing fast performance.",
    tech: ["Next.js", "Stripe", "Tailwind"],
    result: "+35% Conversion",
    client: "Startup Brand",
    live: "https://e-commerce-site-khaki-two.vercel.app/",
    github: "https://github.com/akshuvo101/e-commerce-site",
    slug: "ecommerce",
  },
  {
    title: "3D Solar System Simulation",
    image: "/solar-system.webp",
    description:
      "A visually engaging 3D solar system simulator that showcases planetary orbits, rotations, and realistic space interactions in real time.",
    tech: ["Next.js", "Three.js", "TypeScript"],
    result: "Interactive 3D Experience",
    client: "Academic Project",
    live: "https://3-d-solar-system-simulation-gilt.vercel.app/",
    github: "https://github.com/akshuvo101/3D-Solar-System-Simulation",
    slug: "3d-solar-system-simulation",
  },
  {
    title: "LimArt's Craftilla",
    image: "/limarts-craftilla.webp",
    description:
      "A modern handcrafted products marketplace featuring elegant product showcases, seamless navigation, responsive design, and an engaging shopping experience for artisan creations.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    result: "Optimized Performance & UX",
    client: "LimArts Craftilla",
    live: "https://limart-s-craftilla.vercel.app/",
    github: "https://github.com/akshuvo101/limart-s-craftilla",
    slug: "limarts-craftilla",
  },
];

export default function Portfolio() {
  return (
    <section className="relative py-28 bg-background text-foreground overflow-hidden">

      {/* 🌌 Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">

        {/* 🔥 Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-primary font-medium mb-3">
            FEATURED PROJECTS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Real Results, Not Just{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Pretty UI
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground">
            Discover high-performing digital products, premium templates, and real-world projects built to help businesses launch faster and grow with confidence.
          </p>
        </div>

        {/* 🚀 Projects */}
        <div className="mt-20 grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden border border-border bg-white/70 dark:bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl"
            >

              {/* 🔥 Result Badge */}
              <div className="absolute top-4 right-4 z-20 text-xs px-3 py-1 rounded-full bg-black/80 text-white">
                ⚡ {project.result}
              </div>

              {/* 🖼 Image */}
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-[240px] object-cover transition duration-500 group-hover:scale-110"
                />

                {/* 🔥 Overlay */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">

                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live demo of ${project.title}`}
                    className="px-4 py-2 bg-white text-black rounded-lg text-sm font-medium"
                  >
                    Live Demo
                  </Link>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="px-4 py-2 border border-white text-white rounded-lg text-sm"
                  >
                    Case Study
                  </Link>

                </div>
              </div>

              {/* 📄 Content */}
              <div className="p-6 space-y-4">

                {/* Title */}
                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>

                {/* Client Type */}
                <p className="text-xs text-muted-foreground">
                  {project.client}
                </p>

                {/* Description */}
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Bottom Links */}
                <div className="flex items-center justify-between pt-2">

                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View live site for ${project.title}`}
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Live
                  </Link>

                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <GiThunderBlade className="w-4 h-4" />
                    Code
                  </Link>

                </div>
              </div>

              {/* Glow Hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* 🚀 CTA SECTION */}
        <div className="mt-28 text-center">

          <h3 className="text-3xl font-bold">
            Want results like these?
          </h3>

          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Whether you need a premium template or a custom-built website, Webtila delivers modern digital solutions designed for performance, scalability, and business growth.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-8 px-8 py-3 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
          >
            Start Your Project
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>
      </div>
    </section>
  );
}