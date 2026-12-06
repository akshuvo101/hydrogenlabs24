
"use client";

import {
  Check,
  Sparkles,
  MessageCircle,
  Globe,
  Server,
  Wrench,
  ArrowRight,
  Info,
} from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "$99",
    description:
      "A great starting point for personal websites and small businesses.",
    features: [
      "1-Page website",
      "Responsive design",
      "Basic SEO setup",
      "Performance optimization",
      "Contact information integration",
    ],
    popular: false,
  },
  {
    name: "Standard",
    price: "$299",
    description:
      "For growing businesses that need a professional online presence.",
    features: [
      "Up to 5 pages",
      "Custom UI/UX design",
      "SEO optimization",
      "Contact form integration",
      "Performance optimization",
      "Social media integration",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$599",
    description:
      "Advanced digital solutions for businesses with custom requirements.",
    features: [
      "Custom website or web application",
      "Advanced features and functionality",
      "User authentication",
      "Database integration",
      "AI integration options",
      "Custom dashboard (where applicable)",
      "Priority support",
    ],
    popular: false,
  },
];

const additionalServices = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Custom websites and web applications built around your business requirements.",
    payment: "One-time",
  },
  {
    icon: Server,
    title: "Domain & Hosting Management",
    description:
      "Domain registration assistance, hosting setup, configuration, and renewal management.",
    payment: "Yearly",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Ongoing updates, technical support, security checks, and website improvements.",
    payment: "Monthly / Yearly",
  },
];

export default function Pricing() {
  const whatsappNumber = "8801923184970";

  const handleOrder = (planName: string) => {
    const message = `Hello Hydrogen Labs!

I'm interested in the ${planName} package.

Name:
Email:
WhatsApp:

Project Details:
`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCustomInquiry = () => {
    const message = `Hello Hydrogen Labs!

I'm interested in your additional services.

Service:
Payment Preference:

Name:
Email:
WhatsApp:

Project Requirements:
`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="pricing"
      className="relative py-28 bg-background text-foreground overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-muted/40 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-primary font-medium mb-3">
            PRICING
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Simple & Transparent{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground">
            Flexible pricing for websites, web applications, and
            ongoing digital services. Choose a starting package
            that fits your business needs.
          </p>
        </div>

        {/* Development Plans */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold">
              Website Development Packages
            </h3>
            <p className="mt-3 text-muted-foreground">
              One-time development pricing. Final costs depend on
              your project requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative rounded-2xl border p-8 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                  plan.popular
                    ? "border-purple-500 bg-white/80 dark:bg-white/5 shadow-2xl"
                    : "border-border bg-white/70 dark:bg-white/5"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white text-xs flex items-center gap-1 shadow-lg whitespace-nowrap">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-semibold text-center">
                  {plan.name}
                </h3>

                <p className="mt-4 text-center text-4xl font-bold">
                  {plan.price}
                </p>

                <p className="text-center text-xs text-muted-foreground mt-1">
                  Starting price · One-time
                </p>

                <p className="text-center text-sm text-muted-foreground mt-4 min-h-12">
                  {plan.description}
                </p>

                <div className="h-px bg-border my-6" />

                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleOrder(plan.name)}
                  className={`mt-8 w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white hover:opacity-90"
                      : "border border-border hover:bg-muted"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  Start Project
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div className="mt-28">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm text-primary font-medium mb-3">
              ADDITIONAL SERVICES
            </p>

            <h3 className="text-3xl md:text-4xl font-bold">
              More Than Just{" "}
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Development
              </span>
            </h3>

            <p className="mt-5 text-muted-foreground">
              Keep your digital presence running smoothly with
              flexible management and maintenance services.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {additionalServices.map((service, i) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="group rounded-2xl border border-border bg-white/70 dark:bg-white/5 backdrop-blur-xl p-7 transition duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg transition group-hover:scale-110">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h4 className="mt-6 text-xl font-semibold">
                    {service.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground min-h-16">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-border flex items-center justify-between gap-3">
                    <span className="text-xs text-muted-foreground">
                      Payment
                    </span>

                    <span className="text-sm font-semibold text-primary">
                      {service.payment}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Pricing Information */}
        <div className="mt-16 rounded-2xl border border-border bg-muted/30 backdrop-blur-xl p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Info className="w-5 h-5 text-primary" />
            </div>

            <h3 className="text-xl font-semibold">
              Important Pricing Information
            </h3>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-x-10 gap-y-5 text-sm text-muted-foreground">
            <div>
              <p className="font-semibold text-foreground">
                Development Costs
              </p>
              <p className="mt-1 leading-6">
                Package prices are starting prices for one-time
                development. Complex projects receive a custom quote.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">
                Domain & Hosting
              </p>
              <p className="mt-1 leading-6">
                Domain registration and hosting fees are separate.
                Renewal costs depend on the selected provider and plan.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">
                Third-party Services
              </p>
              <p className="mt-1 leading-6">
                Paid APIs, premium plugins, and external services
                are charged separately where applicable.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">
                AI Integration
              </p>
              <p className="mt-1 leading-6">
                AI development costs depend on project scope.
                AI API usage is billed separately.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">
                Maintenance
              </p>
              <p className="mt-1 leading-6">
                Maintenance is an optional service with monthly
                or yearly plans based on the required support.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">
                Domain Ownership
              </p>
              <p className="mt-1 leading-6">
                Domains should be registered in the client's name
                so they retain ownership and control.
              </p>
            </div>
          </div>
        </div>

        {/* Custom Project CTA */}
        <div className="mt-16 text-center rounded-3xl border border-border bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold">
            Have a Custom Project in Mind?
          </h3>

          <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
            Tell us about your goals. We'll discuss your requirements
            and prepare a solution with transparent pricing.
          </p>

          <button
            onClick={handleCustomInquiry}
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 px-7 py-3 font-medium text-white transition hover:opacity-90"
          >
            <MessageCircle className="w-4 h-4" />
            Get a Custom Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}