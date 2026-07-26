// "use client"; import Link from "next/link"; import { motion } from "framer-motion"; import { ArrowRight, Sparkles, } from "lucide-react"; import HeroBackground from "./HeroBackground"; import HeroDevices from "./HeroDevices"; import TechIcons from "./TechIcons"; export default function Hero() { return (<section className="relative overflow-hidden bg-background pt-24 pb-20 min-h-[calc(100vh-88px)] lg:pt-30 lg:pb-16"> <HeroBackground /> <div className="container relative z-10 mx-auto flex max-w-7xl items-center px-6"> <div className="grid w-full items-center gap-10 lg:grid-cols-2"> {/* ================= LEFT ================= */} <motion.div initial={{ opacity: 0, x: -40, }} animate={{ opacity: 1, x: 0, }} transition={{ duration: 0.8, }} className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left" > {/* Badge */} <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 backdrop-blur-xl"> <Sparkles className="h-4 w-4 text-primary" /> <span className="text-sm font-medium text-primary"> 🚀 Modern Web Solutions </span> </div> {/* Heading */} <h1 className="mt-7 text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-[2rem] lg:text-[3rem]"> Crafting{" "} <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent"> Premium Digital </span> <br /> Experiences That Perform. </h1> {/* Description */} <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg"> Premium Next.js templates and custom web solutions crafted for startups, agencies, and modern businesses. </p> {/* Buttons */} <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"> <Link href="/shop" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" > Browse Templates <ArrowRight className="h-5 w-5" /> </Link> <Link href="/contact" className="inline-flex items-center justify-center rounded-xl border border-border bg-background/70 px-6 py-3 font-semibold backdrop-blur-xl transition hover:bg-muted" > Start a Project </Link> </div> {/* Technologies */} <div className="mt-8 flex justify-center lg:justify-start"> <TechIcons /> </div> </motion.div> {/* ================= RIGHT ================= */} <motion.div initial={{ opacity: 0, x: 40, }} animate={{ opacity: 1, x: 0, }} transition={{ duration: 0.9, delay: 0.2, }} className="relative" > <HeroDevices /> </motion.div> </div> </div> </section>); }

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
// import HeroContent from "./HeroContent";
import HeroDevices from "./HeroDevices";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-88px)] overflow-hidden bg-background pt-24 pb-20 lg:pt-30 lg:pb-16">
      <HeroBackground />

      <div className="container relative z-10 mx-auto flex max-w-7xl items-center px-6">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
          <HeroContent />

          <div className="relative">
            <HeroDevices />
          </div>
        </div>
      </div>
    </section>
  );
}