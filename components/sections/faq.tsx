
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    q: "What does Hydrogen Labs offer?",
    a: "Hydrogen Labs provides premium website templates, UI kits, dashboards, digital assets, and custom web development services for businesses, startups, and creators.",
  },
  {
    q: "Can I request a custom website or web application?",
    a: "Yes. In addition to ready-made templates, Hydrogen Labs offers custom website and full-stack web application development tailored to your business needs.",
  },
  {
    q: "Are your templates easy to customize?",
    a: "Absolutely. Our templates are built with clean, well-structured code, making them easy to customize and integrate into your projects.",
  },
  {
    q: "Do you provide hosting and deployment support?",
    a: "Yes. We can assist with domain setup, hosting configuration, deployment, and launch to ensure your website goes live smoothly.",
  },
  {
    q: "Will my website be SEO and performance optimized?",
    a: "Yes. Every project is developed with SEO best practices, responsive design, fast loading speeds, and performance optimization in mind.",
  },
  {
    q: "Do you provide support after delivery?",
    a: "Yes. We offer ongoing maintenance, updates, bug fixes, and technical support depending on the service or product purchased.",
  },
  {
    q: "What technologies do you use?",
    a: "Our products and services are built using modern technologies such as React, Next.js, TypeScript, Tailwind CSS, Node.js, and other industry-standard tools.",
  },
  {
    q: "Can I use purchased templates for commercial projects?",
    a: "Yes. Template usage depends on the license provided with each product. Please review the license details before purchasing.",
  },
  {
    q: "Do you offer refunds?",
    a: "Due to the nature of digital products, refunds are generally not available. However, if you experience a technical issue, we'll be happy to help resolve it.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-28 bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <p className="text-sm text-primary font-medium mb-3">
            FAQ
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Frequently Asked
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {" "}Questions
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground">
            Answers to common questions about my services and process.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mt-12 space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            const answerId = `faq-answer-${i}`;

            return (
              <div
                key={i}
                className="border border-border rounded-xl bg-muted/30 backdrop-blur overflow-hidden"
              >
                {/* Question */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-medium">
                    {faq.q}
                  </span>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{
                      duration: 0.3,
                      ease: "easeInOut",
                    }}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <div
                  id={answerId}
                  role="region"
                  aria-label={faq.q}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: {
                            duration: 0.35,
                            ease: [0.4, 0, 0.2, 1],
                          },
                          opacity: {
                            duration: 0.25,
                          },
                        }}
                      >
                        <div className="px-6 pb-5 text-sm leading-6 text-muted-foreground">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
