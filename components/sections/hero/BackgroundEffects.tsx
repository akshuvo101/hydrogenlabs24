"use client";

import { motion } from "framer-motion";

const particles = [
  { left: 8, top: 12, size: 6, duration: 10, delay: 0 },
  { left: 18, top: 70, size: 8, duration: 8, delay: 1 },
  { left: 28, top: 35, size: 5, duration: 11, delay: 2 },
  { left: 38, top: 82, size: 7, duration: 9, delay: 0.5 },
  { left: 48, top: 18, size: 10, duration: 12, delay: 1.5 },
  { left: 58, top: 55, size: 6, duration: 7, delay: 0.8 },
  { left: 68, top: 28, size: 9, duration: 10, delay: 2.3 },
  { left: 78, top: 78, size: 5, duration: 9, delay: 3 },
  { left: 88, top: 45, size: 8, duration: 11, delay: 1.8 },
  { left: 94, top: 15, size: 6, duration: 8, delay: 0.2 },
  { left: 12, top: 90, size: 7, duration: 10, delay: 2.5 },
  { left: 25, top: 50, size: 5, duration: 9, delay: 1.1 },
  { left: 42, top: 65, size: 9, duration: 11, delay: 2.7 },
  { left: 54, top: 8, size: 6, duration: 8, delay: 0.9 },
  { left: 72, top: 92, size: 8, duration: 10, delay: 3.2 },
  { left: 83, top: 62, size: 5, duration: 9, delay: 1.6 },
  { left: 92, top: 82, size: 7, duration: 12, delay: 2.9 },
  { left: 6, top: 42, size: 8, duration: 8, delay: 0.7 },
];

export default function BackgroundEffects() {
  return (
    <>
      {/* Main Background */}
      <div className="absolute inset-0 -z-50 overflow-hidden bg-background">

        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />

        {/* Left Glow */}
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-48 -left-44 h-[520px] w-[520px] rounded-full bg-cyan-500/20 blur-[140px]"
        />

        {/* Right Glow */}
        <motion.div
          animate={{
            x: [0, -90, 0],
            y: [0, 70, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-44 -right-40 h-[520px] w-[520px] rounded-full bg-fuchsia-500/20 blur-[150px]"
        />

        {/* Center Glow */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 20, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-violet-500/15 blur-[120px]"
        />

        {/* Accent Glows */}
        <div className="absolute top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute bottom-10 left-1/3 h-60 w-60 rounded-full bg-emerald-500/10 blur-[100px]" />

        {/* Grid */}
        <div
          className="
            absolute inset-0
            opacity-[0.04]
            dark:opacity-[0.07]
            bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)]
            bg-[size:70px_70px]
          "
        />

      </div>

      {/* Floating Particles */}
      <div className="pointer-events-none absolute inset-0 -z-40 overflow-hidden">

        {particles.map((item, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-primary/30"
            style={{
              left: `${item.left}%`,
              top: `${item.top}%`,
              width: item.size,
              height: item.size,
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.2, 0.9, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      </div>

      {/* Noise */}
      <div
        className="
          absolute inset-0
          -z-30
          opacity-[0.02]
          mix-blend-soft-light
          bg-[url('/noise.png')]
        "
      />
    </>
  );
}