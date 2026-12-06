"use client";

import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { getServiceBySlug } from "@/lib/services";
import ServiceImage from "@/components/services/service-image";

const serviceOrder = [
  "business-corporate-websites",
  "e-commerce-websites",
  "custom-web-applications",
  "ai-chatbots-assistants",
  "booking-management-systems",
  "landing-pages-marketing-websites",
  "portfolio-websites",
  "saas-web-platforms",
];

const sectionServices = serviceOrder.map((slug) => {
  const service = getServiceBySlug(slug);

  if (!service) {
    throw new Error(`Services section references unknown service "${slug}".`);
  }

  return service;
});

type ServicesProps = {
  featuredOnly?: boolean;
};

export default function Services({ featuredOnly = false }: ServicesProps) {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const displayedServices = featuredOnly
    ? sectionServices.slice(0, 6)
    : sectionServices;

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
            Building thoughtful websites and applications that help businesses
            serve their customers and teams more effectively.
          </p>
        </div>

        {/* 🔥 Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {displayedServices.map((service) => {
            const isExpanded = expandedService === service.id;
            const detailsId = `service-details-${service.id}`;

            return (
              <div
                key={service.id}
                className="group relative rounded-2xl border border-border bg-muted/30 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl"
              >
                {/* Glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 opacity-0 blur-xl transition duration-500 group-hover:opacity-20 group-hover:from-blue-500 group-hover:via-purple-500 group-hover:to-pink-500" />

                {/* Service image */}
                <div className="relative w-14 h-14 rounded-xl shadow-lg">
                  <ServiceImage
                    service={service}
                    className="h-full w-full overflow-hidden rounded-xl"
                    sizes="56px"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-semibold">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-muted-foreground">
                  {service.shortDescription}
                </p>

                <div
                  id={detailsId}
                  aria-hidden={!isExpanded}
                  inert={!isExpanded}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="mt-6 border-t border-border/70 pt-6">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>

                      <h4 className="mt-5 text-sm font-semibold">
                        Key features
                      </h4>
                      <ul className="mt-3 space-y-3 text-sm">
                        {service.features.slice(0, 5).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-muted-foreground"
                          >
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <h4 className="mt-5 text-sm font-semibold">Ideal for</h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {service.idealCustomers.join(", ")}
                      </p>

                      <Link
                        href={`/contact?service=${service.slug}#contact-form`}
                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
                      >
                        Get a Quote
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  onClick={() =>
                    setExpandedService(isExpanded ? null : service.id)
                  }
                  className="mt-8 inline-flex items-center gap-2 text-primary font-medium group/link"
                >
                  {isExpanded ? "Hide Details" : "View Details"}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`View the ${service.title} service page`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  View Service Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>

        {featuredOnly && (
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-muted/40 px-6 py-3 font-semibold transition-colors hover:bg-muted"
            >
              Explore All Services
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}