"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      alert("✅ Message sent successfully!");

      /* 🔥 Reset Form */
      form.reset();

    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative py-28 bg-background text-foreground overflow-hidden"
    >
      {/* 🌌 Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[450px] h-[250px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* 🔹 LEFT */}
        <div>
          <p className="text-sm text-primary font-medium mb-3">
            CONTACT
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Let’s Work
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {" "}Together
            </span>
          </h2>

          <p className="mt-6 text-muted-foreground max-w-md leading-relaxed">
            Have a project idea or business goal?
            Let’s build something modern, scalable
            and high-converting together.
          </p>

          {/* 🔥 Quick Info */}
          <div className="mt-10 space-y-6 text-sm">

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-muted/40 border border-border">
                <Mail className="w-5 h-5 text-primary" />
              </div>

              <div>
                <p className="text-muted-foreground text-xs">
                  Email
                </p>

                <p className="font-medium">
                  akshuvo166@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-muted/40 border border-border">
                <Phone className="w-5 h-5 text-primary" />
              </div>

              <div>
                <p className="text-muted-foreground text-xs">
                  Phone
                </p>

                <p className="font-medium">
                  +880 1923-184970
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-muted/40 border border-border">
                <MapPin className="w-5 h-5 text-primary" />
              </div>

              <div>
                <p className="text-muted-foreground text-xs">
                  Location
                </p>

                <p className="font-medium">
                  Dhaka, Bangladesh
                </p>
              </div>
            </div>

          </div>

          {/* 🔥 Mini Trust */}
          <div className="mt-10 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <div className="px-4 py-2 rounded-full border border-border bg-muted/40">
              ⚡ Fast Response
            </div>

            <div className="px-4 py-2 rounded-full border border-border bg-muted/40">
              🚀 Modern Stack
            </div>

            <div className="px-4 py-2 rounded-full border border-border bg-muted/40">
              💬 Free Consultation
            </div>
          </div>
        </div>

        {/* 🔹 RIGHT FORM */}
        <form
          onSubmit={handleSubmit}
          className="relative rounded-3xl border border-border bg-muted/30 backdrop-blur-xl p-8 md:p-10 space-y-6 shadow-2xl"
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />

          <div className="relative">
            <label className="text-sm font-medium">
              Full Name
            </label>

            <input
              name="name"
              required
              placeholder="John Doe"
              className="w-full mt-2 px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary transition"
            />
          </div>

          <div className="relative">
            <label className="text-sm font-medium">
              Email Address
            </label>

            <input
              name="email"
              type="email"
              required
              placeholder="john@example.com"
              className="w-full mt-2 px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary transition"
            />
          </div>

          <div className="relative">
            <label className="text-sm font-medium">
              Project Details
            </label>

            <textarea
              name="message"
              required
              rows={6}
              placeholder="Tell me about your project..."
              className="w-full mt-2 px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary transition resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium hover:opacity-90 transition flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />

            {loading ? "Sending..." : "Send Message"}
          </button>

          <p className="text-xs text-center text-muted-foreground">
            🔒 Your information is secure & never shared
          </p>
        </form>
      </div>
    </section>
  );
}