
"use client";

import { Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { getServiceBySlug, services } from "@/lib/services";

type ContactProps = {
  selectedService?: string;
  headingLevel?: "h1" | "h2";
};

export default function Contact({
  selectedService,
  headingLevel = "h2",
}: ContactProps) {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const initialService =
    getServiceBySlug(selectedService ?? "")?.slug ?? "";
  const Heading = headingLevel;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const service = getServiceBySlug(
      String(formData.get("service") ?? "")
    );

    const phone = String(formData.get("phone") ?? "").trim();
    const budget = String(formData.get("budget") ?? "").trim();
    const requirements = String(formData.get("message") ?? "").trim();

    const message = [
      `Service: ${service?.title ?? "Not specified"}`,
      phone && `Phone: ${phone}`,
      budget && `Budget: ${budget}`,
      `Project requirements:\n${requirements}`,
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Something went wrong. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        message: "Message sent successfully. We’ll be in touch soon.",
      });
      form.reset();
    } catch (error) {
      console.error(error);
      setFeedback({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <section
      id="contact"
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-background px-5 py-6 text-foreground"
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-purple-500/10 blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 lg:min-h-[calc(100svh-10rem)] lg:grid-cols-2 lg:gap-12">

        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center">

          <p className="mb-2 text-xs font-bold tracking-[0.22em] text-primary">
            GET IN TOUCH
          </p>

          <Heading className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
            Let’s Build
            <span className="block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Something Great.
            </span>
          </Heading>

          <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
            Have an idea or a business goal? Let’s turn it into
            a modern digital experience that makes an impact.
          </p>

          {/* Contact information */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">

            <a
              href="https://wa.me/8801923184970"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-muted/20 p-3.5 transition hover:border-primary/50 hover:bg-muted/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Phone className="h-5 w-5 text-primary" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-wider text-muted-foreground">
                  WHATSAPP / CALL
                </p>
                <p className="mt-1 text-sm font-semibold">
                  +880 1923-184970
                </p>
              </div>
            </a>

            <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-muted/20 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>

              <div>
                <p className="text-[10px] font-semibold tracking-wider text-muted-foreground">
                  LOCATION
                </p>
                <p className="mt-1 text-sm font-semibold">
                  Dhaka, Bangladesh
                </p>
              </div>
            </div>
          </div>

          {/* Short trust message */}
          <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for new projects
            <span className="mx-1 text-border">|</span>
            Free consultation
          </div>
        </div>

        {/* RIGHT SIDE: COMPACT FORM */}
        <form
          id="contact-form"
          onSubmit={handleSubmit}
          aria-busy={loading}
          className="relative space-y-3.5 rounded-2xl border border-border bg-muted/30 p-5 shadow-xl backdrop-blur-xl sm:p-6"
        >
          <div className="mb-4">
            <h3 className="text-xl font-bold">
              Start a Project
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Tell us a little about your project.
            </p>
          </div>

          {/* Name and Email */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="text-xs font-medium"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="text-xs font-medium"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>

          {/* Service */}
          <div>
            <label
              htmlFor="contact-service"
              className="text-xs font-medium"
            >
              Service
            </label>

            <select
              id="contact-service"
              name="service"
              defaultValue={initialService}
              className={inputClass}
            >
              <option value="">
                Choose a service (optional)
              </option>

              {services.map((serviceOption) => (
                <option
                  key={serviceOption.id}
                  value={serviceOption.slug}
                >
                  {serviceOption.title}
                </option>
              ))}
            </select>
          </div>

          {/* Phone and Budget */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-phone"
                className="text-xs font-medium"
              >
                Phone <span className="text-muted-foreground">(Optional)</span>
              </label>

              <input
                id="contact-phone"
                name="phone"
                type="tel"
                maxLength={30}
                autoComplete="tel"
                placeholder="Phone number"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="contact-budget"
                className="text-xs font-medium"
              >
                Budget <span className="text-muted-foreground">(Optional)</span>
              </label>

              <input
                id="contact-budget"
                name="budget"
                type="text"
                maxLength={100}
                placeholder="Estimated budget"
                className={inputClass}
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="text-xs font-medium"
            >
              Project Requirements
            </label>

            <textarea
              id="contact-message"
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={3}
              placeholder="What would you like to build?"
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {loading ? "Sending..." : "Send Message"}
          </button>

          {feedback && (
            <p
              role={feedback.type === "error" ? "alert" : "status"}
              className={`text-center text-sm ${
                feedback.type === "error" ? "text-red-600" : "text-emerald-600"
              }`}
            >
              {feedback.message}
            </p>
          )}

          <p className="text-center text-[10px] text-muted-foreground">
            🔒 Your details are used only to respond to your inquiry.
          </p>
        </form>
      </div>
    </section>
  );
}