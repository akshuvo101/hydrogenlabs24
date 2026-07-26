"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaGithub,
  FaWhatsapp,
} from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";
import { Mail, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const whatsappNumber = "8801923184970"; // 🔥 replace

  const [time, setTime] = useState("");

  /* ⏱ Live Time */
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(
        now.toLocaleString("en-US", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  /* 📦 WhatsApp */
  const handleWhatsApp = () => {
    const msg = "Hi, I want to start a project.";

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };

  /* 📩 Newsletter */
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error(data.error);
        return;
      }

      alert("✅ Subscribed successfully!");
      setEmail("");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative mt-32 border-t border-border bg-background text-foreground overflow-hidden">
      {/* 🌌 Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-12 text-center md:text-left">

        {/* 🔹 Brand */}
        <div className="flex flex-col items-center md:items-start">

          {/* 🔥 Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
          >
            {/* Logo Image */}
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-border bg-muted/40 backdrop-blur flex items-center justify-center shadow-lg group-hover:scale-105 transition duration-300">

              <Image
                src="/webtila-logo-4.webp"
                alt="Webtila Logo"
                fill
                className="object-cover"
              />
            </div>

            {/* Brand Text */}
            <div className="flex flex-col leading-none text-left">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Webtila
              </span>

              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-muted-foreground mt-1">
                Modern Web & Digital Solutions
              </span>
            </div>
          </Link>

          {/* Description */}
          <p className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Building modern, scalable and high-performance web
            applications with premium user experience.
          </p>

          {/* 🔥 Live Time */}
          <p className="mt-4 text-xs text-muted-foreground">
            🕒 {time}
          </p>

          {/* 🔥 Fake Activity */}
          <p className="mt-2 text-xs text-green-400">
            ⚡ Last project delivered 2 days ago
          </p>

          {/* WhatsApp */}
          <button
            type="button"
            onClick={handleWhatsApp}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-700 hover:bg-green-800 text-white text-sm transition shadow-lg hover:scale-105"
          >
            <FaWhatsapp aria-hidden="true" />
            WhatsApp Me
          </button>
        </div>

        {/* 🔹 Navigation */}
        <div>
          <h3 className="font-semibold mb-5 text-lg">
            Navigation
          </h3>

          <ul className="space-y-3 text-sm">
            {[
              "Home",
              "Services",
              "About",
              "Portfolio",
              "Shop",
              "Pricing",
              "Contact",
            ].map((item) => (
              <li key={item}>
                <Link
                  href={`/${
                    item.toLowerCase() === "home"
                      ? ""
                      : item.toLowerCase()
                  }`}
                  className="text-muted-foreground hover:text-primary transition inline-flex items-center gap-2 group"
                >
                  <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />

                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 🔹 Social Links */}
        <div>
          <h3 className="font-semibold mb-5 text-lg">
            Connect
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            Let’s connect and build something amazing together.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 flex-wrap">

            {/* GitHub */}
            <Link
              href="https://github.com/akshuvo101"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Webtila on GitHub"
              className="group p-3 rounded-xl border border-border bg-muted/40 hover:bg-white/10 hover:border-white/20 transition duration-300"
            >
              <FaGithub
                aria-hidden="true"
                className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition"
              />
            </Link>

            {/* WhatsApp */}
            <button
              type="button"
              onClick={handleWhatsApp}
              aria-label="Contact us on WhatsApp"
              className="group p-3 rounded-xl border border-border bg-muted/40 hover:bg-green-500/10 hover:border-green-500/30 transition duration-300"
            >
              <FaWhatsapp
                aria-hidden="true"
                className="w-5 h-5 text-muted-foreground group-hover:text-green-500 transition"
              />
            </button>

          </div>

          {/* Extra Text */}
          <p className="text-xs text-muted-foreground mt-6">
            🚀 Available for freelance & remote work
          </p>
        </div>

        {/* 🔹 Newsletter */}
        <div>
          <h3 className="font-semibold mb-5 text-lg">
            Newsletter
          </h3>

          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
            Get premium tips, updates & free resources directly
            to your inbox.
          </p>

          {/* Newsletter Form */}
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="w-full px-4 py-3 rounded-xl border border-border bg-muted/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
            />

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white text-sm font-medium hover:opacity-90 transition shadow-lg"
            >
              {loading ? "Please wait..." : "Subscribe"}
            </button>
          </form>

          {/* Mini CTA */}
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all"
          >
            Contact Me
            <Mail className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 🔻 Bottom */}
      <div className="border-t border-border py-6 text-center text-sm text-muted-foreground px-6">
        © {new Date().getFullYear()} Webtila. All rights reserved.
      </div>
    </footer>
  );
}