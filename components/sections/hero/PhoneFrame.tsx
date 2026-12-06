"use client";

import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";

export default function PhoneFrame() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{
          opacity: 0,
          x: 40,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, -10, 0],
          scale: 1,
          rotate: [10, 8, 10],
        }}
        transition={{
          opacity: {
            duration: 0.6,
            delay: 0.2,
          },
          x: {
            duration: 0.6,
            delay: 0.2,
          },
          y: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="origin-bottom-left relative w-[160px] sm:w-[175px] lg:w-[185px] xl:w-[195px]"
      >
        {/* Glow */}
        <div className="absolute inset-0 rounded-[42px] bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 blur-2xl" />

        {/* Device */}
        <div className="relative rounded-[2.6rem] border border-white/10 bg-neutral-900 p-[6px] shadow-[0_35px_90px_rgba(0,0,0,.35)]">
          {/* Screen */}
          <div className="relative overflow-hidden rounded-[2.2rem] bg-black">
            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-neutral-950 ring-1 ring-white/10" />

            {/* Screenshot */}
            <Image
              src="/hydrozen-labs-phone.png"
              alt="Hydrogen Labs Mobile Preview"
              width={450}
              height={900}
              loading="lazy"
              sizes="195px"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* Reflection */}
        <div className="pointer-events-none absolute inset-0 rounded-[2.6rem] bg-gradient-to-br from-white/10 via-transparent to-transparent" />

        {/* Shadow */}
        <div className="mx-auto mt-4 h-8 w-24 rounded-full bg-black/20 blur-2xl" />
      </motion.div>
    </MotionConfig>
  );
}
