"use client";

import { Check, Sparkles, MessageCircle, Clock } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "$99",
    description: "Perfect for small business or personal website",
    features: [
      "1 Page Website",
      "Responsive Design",
      "Basic SEO",
      "Fast Performance",
    ],
    popular: false,
  },
  {
    name: "Standard",
    price: "$299",
    description: "Best choice for growing businesses",
    features: [
      "Up to 5 Pages",
      "Modern UI/UX Design",
      "SEO Optimization",
      "Contact Form",
      "Performance Optimization",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$599",
    description: "Advanced solution for serious businesses",
    features: [
      "Full Website / Web App",
      "Custom Features",
      "Authentication",
      "Database Integration",
      "Priority Support",
    ],
    popular: false,
  },
];

export default function Pricing() {
  const whatsappNumber = "8801923184970"; // 🔥 replace

  const handleOrder = (planName: string) => {
    const message = `🔥 New Project Inquiry

📦 Plan: ${planName}

👤 Name:
📧 Email:
📱 WhatsApp:

💡 Project Details:
`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="relative py-28 bg-background text-foreground overflow-hidden">
      {/* 🌌 Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-muted/40 to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6">
        {/* 🔥 Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-primary font-medium mb-3">PRICING</p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Simple & Transparent{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground">
            Choose a plan that fits your needs. No hidden fees, clear pricing.
          </p>

          {/* 🔥 Urgency */}
          <div className="mt-6 inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-border bg-muted/40">
            <Clock className="w-4 h-4 text-yellow-400" />
            Only <span className="text-primary font-semibold">
              3 slots
            </span>{" "}
            left this month
          </div>
        </div>

        {/* 💰 Plans */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl border p-8 backdrop-blur-xl transition duration-500 hover:-translate-y-3 hover:shadow-2xl ${
                plan.popular
                  ? "border-purple-500 bg-white/80 dark:bg-white/5 scale-105 shadow-2xl"
                  : "border-border bg-white/70 dark:bg-white/5"
              }`}
            >
              {/* 🔥 Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white text-xs flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-2xl font-semibold text-center">
                {plan.name}
              </h3>

              {/* Price */}
              <p className="mt-4 text-center text-4xl font-bold">
                {plan.price}
              </p>

              <p className="text-center text-sm text-muted-foreground mt-2">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="mt-8 space-y-3">
                {plan.features.map((f, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <Check className="w-4 h-4 text-green-400" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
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

              {/* 🔥 Micro trust */}
              <p className="text-xs text-center text-muted-foreground mt-3">
                ⚡ Usually replies within 5 minutes
              </p>
            </motion.div>
          ))}
        </div>

        {/* 🔥 Trust Row */}
        <div className="mt-16 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <p>✅ 100% Satisfaction</p>
          <p>🚀 Fast Delivery</p>
          <p>🔁 Unlimited Revisions</p>
          <p>💬 Direct WhatsApp Support</p>
        </div>
      </div>
    </section>
  );
}
