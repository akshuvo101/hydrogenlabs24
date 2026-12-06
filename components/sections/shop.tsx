"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import ServiceImage from "@/components/services/service-image";
import { services } from "@/lib/services";

export default function Shop() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/90 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-purple-500 text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            Our Services
          </div>

          <h2 className="text-3xl md:text-5xl font-bold">
            What We{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Build
            </span>
          </h2>

          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Digital solutions designed to help businesses grow, innovate, and succeed.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => (
            <motion.article
              key={service.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-lg transition-shadow duration-300 hover:shadow-2xl"
            >
              <ServiceImage
                service={service}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                className="aspect-[16/10] w-full overflow-hidden bg-muted"
              />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                  {service.shortDescription}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`View details for ${service.title}`}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-lg font-medium text-primary outline-none transition-colors hover:text-blue-700 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  View Details
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}