
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  Code2,
  BrainCircuit,
  Globe,
} from "lucide-react";

const solutions = [
  {
    icon: Globe,
    label: "Modern Websites",
  },
  {
    icon: Code2,
    label: "Web Applications",
  },
  {
    icon: BrainCircuit,
    label: "AI-Powered Solutions",
  },
];

export default function CTA() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-80px)] items-center justify-center overflow-hidden bg-[#fbfcff] px-5 py-12 text-slate-900 dark:bg-[#080d1b] dark:text-white sm:px-8">

      {/* Premium Background */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">

        {/* Main gradient atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(219,234,254,0.65),transparent_55%),radial-gradient(ellipse_at_5%_10%,rgba(191,219,254,0.35),transparent_35%),radial-gradient(ellipse_at_95%_90%,rgba(221,214,254,0.45),transparent_38%)] dark:bg-[radial-gradient(ellipse_at_50%_40%,rgba(30,64,175,0.20),transparent_55%),radial-gradient(ellipse_at_5%_10%,rgba(37,99,235,0.13),transparent_35%),radial-gradient(ellipse_at_95%_90%,rgba(126,34,206,0.16),transparent_38%)]" />

        {/* Subtle technical grid */}
        <div className="absolute inset-0 opacity-[0.22] dark:opacity-[0.08] [background-image:linear-gradient(rgba(59,130,246,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

        {/* Left blue atmosphere */}
        <div className="absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-blue-400/15 blur-[100px] dark:bg-blue-600/15" />

        {/* Right purple atmosphere */}
        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-400/20 blur-[110px] dark:bg-purple-600/15" />

        {/* Large geometric circles */}
        <div className="absolute -left-40 -top-48 h-[480px] w-[480px] rounded-full border border-blue-400/20 dark:border-blue-400/10" />

        <div className="absolute -left-24 -top-32 h-[350px] w-[350px] rounded-full border border-blue-400/15 dark:border-blue-400/10" />

        <div className="absolute -bottom-64 -right-40 h-[600px] w-[600px] rounded-full border border-purple-400/20 dark:border-purple-400/10" />

        <div className="absolute -bottom-48 -right-24 h-[420px] w-[420px] rounded-full border border-indigo-400/15 dark:border-indigo-400/10" />

        {/* Decorative dotted patterns */}
        <div className="absolute left-[12%] top-[22%] grid grid-cols-4 gap-4 opacity-50">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-blue-500/50"
            />
          ))}
        </div>

        <div className="absolute bottom-[18%] right-[12%] grid grid-cols-4 gap-4 opacity-40">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-purple-500/50"
            />
          ))}
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute right-[17%] top-[17%] h-12 w-12 rotate-45 rounded-xl border border-blue-400/30" />

        <div className="absolute bottom-[23%] left-[16%] h-7 w-7 rotate-45 border border-purple-400/40" />

        <div className="absolute right-[25%] bottom-[30%] h-3 w-3 rounded-full bg-blue-400/40" />

        <div className="absolute left-[25%] top-[65%] h-2.5 w-2.5 rounded-full bg-purple-400/50" />

      </div>

      {/* Main Content */}
      <div className="relative mx-auto w-full max-w-6xl text-center">

        {/* Brand Icon */}
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white shadow-xl shadow-blue-500/25">
          <Sparkles className="h-7 w-7" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-blue-700 shadow-sm ring-1 ring-blue-200/70 dark:bg-blue-400/10 dark:text-blue-300 dark:ring-blue-400/20">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          LET'S BUILD SOMETHING GREAT
        </div>

        {/* Heading */}
        <h2 className="mx-auto mt-7 max-w-5xl text-4xl font-extrabold leading-[1.13] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Have an Idea?
          <br />
          Let's Turn It Into
          <span className="mt-1 block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
            Something Powerful.
          </span>
        </h2>

        {/* Single-line Description */}
        <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base md:text-lg">
          We build modern websites, powerful web applications, and intelligent AI-powered solutions.
        </p>

        {/* Services */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          {solutions.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                {item.label}
              </div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/30"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/portfolio"
            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-white/80 px-8 py-4 text-sm font-semibold text-slate-800 shadow-md shadow-slate-900/5 ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg dark:bg-white/5 dark:text-white dark:ring-white/15 dark:hover:bg-white/10"
          >
            Explore Our Work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

        </div>

        {/* Bottom Contact Note */}
        <div className="mt-9 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          <MessageCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>
            Have a question? Let's talk about your next project.
          </span>
        </div>

      </div>
    </section>
  );
}
