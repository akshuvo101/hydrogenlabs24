"use client";

import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";

import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSupabase,
  SiStripe,
  SiDocker,
  SiGithub,
  SiVercel,
  SiPostgresql,
  SiFramer,
} from "react-icons/si";

const technologies = [
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
    bg: "from-neutral-900 to-neutral-800",
  },
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
    bg: "from-sky-500/20 to-cyan-500/20",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
    bg: "from-blue-500/20 to-sky-500/20",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38BDF8",
    bg: "from-cyan-500/20 to-blue-500/20",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#68A063",
    bg: "from-green-500/20 to-emerald-500/20",
  },
  {
    name: "Express",
    icon: SiExpress,
    color: "#9CA3AF",
    bg: "from-neutral-600/20 to-neutral-700/20",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#00ED64",
    bg: "from-green-500/20 to-lime-500/20",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "#3ECF8E",
    bg: "from-emerald-500/20 to-green-500/20",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#336791",
    bg: "from-sky-500/20 to-indigo-500/20",
  },
  {
    name: "Stripe",
    icon: SiStripe,
    color: "#635BFF",
    bg: "from-violet-500/20 to-purple-500/20",
  },
  {
    name: "Docker",
    icon: SiDocker,
    color: "#2496ED",
    bg: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "#ffffff",
    bg: "from-neutral-900 to-neutral-700",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    color: "#ffffff",
    bg: "from-neutral-900 to-black",
  },
  {
    name: "Framer Motion",
    icon: SiFramer,
    color: "#9B5CF6",
    bg: "from-pink-500/20 to-purple-500/20",
  },
];

function TechCard({
  tech,
}: {
  tech: (typeof technologies)[number];
}) {
  const Icon = tech.icon;

  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.05,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
      }}
      className="group relative mx-3 overflow-hidden rounded-2xl border border-white/10 bg-background/60 backdrop-blur-xl"
    >
      {/* Glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${tech.bg} opacity-0 transition duration-500 group-hover:opacity-100`}
      />

      {/* Border Glow */}
      <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-primary/40 transition" />

      <div className="relative flex items-center gap-3 px-6 py-4">

        {/* Icon */}

        <motion.div
          animate={{
            y: [0, -3, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          style={{
            color: tech.color,
          }}
          className="text-2xl"
        >
          <Icon />
        </motion.div>

        {/* Name */}

        <div>

          <p className="font-medium whitespace-nowrap">
            {tech.name}
          </p>

          <p className="text-xs text-muted-foreground">
            Production Ready
          </p>

        </div>
      </div>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section className="relative mt-8">

      {/* Heading */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.6,
        }}
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          Powered By Modern Technologies
        </p>
      </motion.div>

      {/* First Row */}

      <div className="relative">

        <div className="absolute left-0 top-0 z-20 h-full w-20 bg-gradient-to-r from-background to-transparent" />

        <div className="absolute right-0 top-0 z-20 h-full w-20 bg-gradient-to-l from-background to-transparent" />

        <Marquee
          speed={35}
          pauseOnHover
          gradient={false}
        >
          {technologies.map((tech) => (
            <TechCard
              key={tech.name}
              tech={tech}
            />
          ))}
        </Marquee>

      </div>

      {/* Second Row */}

      <div className="relative mt-4">

        <div className="absolute left-0 top-0 z-20 h-full w-20 bg-gradient-to-r from-background to-transparent" />

        <div className="absolute right-0 top-0 z-20 h-full w-20 bg-gradient-to-l from-background to-transparent" />

        <Marquee
          speed={28}
          direction="right"
          pauseOnHover
          gradient={false}
        >
          {[...technologies].reverse().map((tech) => (
            <TechCard
              key={tech.name}
              tech={tech}
            />
          ))}
        </Marquee>

      </div>

      {/* Bottom Text */}

      <motion.p
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: .4,
        }}
        className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted-foreground"
      >
        Built with the latest technologies to deliver
        <span className="mx-1 font-semibold text-primary">
          blazing-fast performance
        </span>
        ,
        <span className="mx-1 font-semibold text-primary">
          modern UI
        </span>
        ,
        secure architecture,
        and scalable web applications.
      </motion.p>

    </section>
  );
}