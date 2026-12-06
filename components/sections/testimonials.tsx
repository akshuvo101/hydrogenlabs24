"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "John Smith",
    role: "CEO, StartupX",
    image: "/user1.webp",
    review:
      "Shuvo delivered an outstanding website. The performance and design exceeded our expectations.",
  },
  {
    name: "Sarah Johnson",
    role: "Founder, Brandify",
    image: "/user2.webp",
    review:
      "Very professional and fast delivery. Highly recommended for modern web applications.",
  },
  {
    name: "Michael Lee",
    role: "Product Manager",
    image: "/user3.webp",
    review:
      "Amazing experience! The UI/UX quality is top-notch and everything works flawlessly.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-primary font-medium mb-3">
            CLIENT REVIEWS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            What Clients
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {" "}Say
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground">
            Real feedback from clients who trusted Hydrogen Labs to build high-quality digital products and modern web solutions.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">

          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative p-8 rounded-2xl border border-border bg-muted/30 backdrop-blur hover:-translate-y-2 transition duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 text-yellow-400 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>

              {/* Review */}
              <p className="text-muted-foreground">"{t.review}"</p>

              {/* User */}
              <div className="mt-6 flex items-center gap-4">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />

                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}