"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  ShieldCheck,
  Zap,
  Globe,
  Layers3,
  Code2,
} from "lucide-react";

const cards = [
  {
    icon: Rocket,
    title: "Fast Performance",
    color: "from-blue-500 to-cyan-500",
    position: "top-8 -left-8",
  },
  {
    icon: ShieldCheck,
    title: "Secure APIs",
    color: "from-emerald-500 to-green-500",
    position: "top-12 -right-10",
  },
  {
    icon: Globe,
    title: "SEO Ready",
    color: "from-purple-500 to-pink-500",
    position: "bottom-10 -left-10",
  },
  {
    icon: Layers3,
    title: "Premium UI",
    color: "from-orange-500 to-yellow-500",
    position: "bottom-0 right-0",
  },
];

export default function FloatingCards() {
  return (
    <>
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: [0, -10, 0],
              scale: 1,
            }}
            transition={{
              opacity: {
                duration: 0.6,
                delay: index * 0.2,
              },
              y: {
                duration: 4 + index,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className={`
              absolute
              ${card.position}
              hidden
              lg:flex
              items-center
              gap-3
              px-5
              py-3
              rounded-2xl
              border
              border-white/15
              bg-white/10
              dark:bg-white/5
              backdrop-blur-xl
              shadow-2xl
              z-30
            `}
          >
            <div
              className={`w-11 h-11 rounded-xl bg-gradient-to-r ${card.color} flex items-center justify-center shadow-lg`}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>

            <div>
              <p className="font-semibold text-sm">
                {card.title}
              </p>

              <p className="text-xs text-muted-foreground">
                Production Ready
              </p>
            </div>
          </motion.div>
        );
      })}

      {/* Center Floating Badge */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          -bottom-10
          hidden
          lg:flex
          items-center
          gap-3
          px-6
          py-4
          rounded-2xl
          border
          border-white/15
          bg-background/80
          backdrop-blur-2xl
          shadow-2xl
          z-40
        "
      >
        <div className="flex -space-x-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
            <Code2 className="w-5 h-5 text-white" />
          </div>

          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>

          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
            <Rocket className="w-5 h-5 text-white" />
          </div>
        </div>

        <div>
          <p className="font-semibold">
            Modern Full-Stack Solutions
          </p>

          <p className="text-xs text-muted-foreground">
            Next.js • Node.js • MongoDB • Supabase
          </p>
        </div>
      </motion.div>
    </>
  );
}