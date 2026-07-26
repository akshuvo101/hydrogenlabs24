"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import Image from "next/image";
import { useTheme } from "next-themes";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Shop", href: "/shop" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  /* Prevent hydration mismatch */
  useEffect(() => {
    setMounted(true);
  }, []);

  /* Scroll */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setProgress((scrollTop / docHeight) * 100);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Theme Toggle */
  const toggleDark = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 w-full z-50 px-3 md:px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-border bg-background/60 px-6 py-3 backdrop-blur-md">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-border bg-white/70 dark:bg-white/5" />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold text-primary">Webtila</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Modern Web & Digital Solutions
              </span>
            </div>
          </Link>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* 🔥 Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-[60]"
        style={{ width: `${progress}%` }}
      />

      <header
        className={clsx(
          "fixed top-0 left-0 w-full z-50 transition-all duration-500",
          scrolled ? "px-6 py-3" : "px-3 md:px-6 py-5",
        )}
      >
        <div
          className={clsx(
            "mx-auto flex items-center justify-between rounded-2xl transition-all duration-500",
            scrolled
              ? "max-w-6xl bg-background/80 backdrop-blur-xl border border-border shadow-xl"
              : "max-w-7xl bg-background/60 backdrop-blur-md border border-border",
          )}
        >
          <div className="flex items-center justify-between w-full px-6 py-3">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              {/* Logo Image */}
              <div className="relative w-10 h-10 overflow-hidden rounded-xl border border-border bg-white/70 dark:bg-white/5 backdrop-blur-md shadow-lg">
                <Image
                  src="/webtila-logo-4.webp"
                  alt="Webtila Logo"
                  fill
                  sizes="40px"
                  className="object-cover transition duration-500 group-hover:scale-110"
                  priority
                />
              </div>

              {/* Brand Text */}
              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Webtila
                </span>

                <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Modern Web & Digital Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-8 text-sm font-medium">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="relative group"
                  >
                    <span
                      className={clsx(
                        "transition-colors duration-300",
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      {link.name}
                    </span>

                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-blue-500 to-pink-500 transition-all duration-300 group-hover:w-full" />

                    {isActive && (
                      <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-blue-500 to-purple-500" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right */}
            <div className="flex items-center gap-3">
              {/* 🌙 Dark Toggle */}
              <button
                onClick={toggleDark}
                className="p-2 rounded-lg border border-border bg-muted/40 hover:bg-muted transition"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-yellow-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              {/* Availability */}
              <div className="hidden md:flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-border bg-muted/40">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Available
              </div>

              {/* CTA */}
              <Link
                href="/contact"
                className="hidden md:inline-flex relative px-5 py-2 text-sm font-semibold text-white rounded-lg overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-90 group-hover:opacity-100 transition" />
                <span className="relative z-10">Start Project</span>
              </Link>

              {/* 🔥 Premium Mobile Toggle */}
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="md:hidden p-2 rounded-lg border border-border bg-muted/40 hover:bg-muted transition"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: open ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {open ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </motion.div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden mt-3 mx-4 rounded-xl bg-background/90 backdrop-blur-xl border border-border p-6"
            >
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg text-muted-foreground hover:text-foreground transition"
                  >
                    {link.name}
                  </Link>
                ))}

                <Link
                  href="/contact"
                  className="mt-4 text-center px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium"
                >
                  Start Project
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
