"use client";

import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiSupabase,
  SiStripe,
} from "react-icons/si";

const technologies = [
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38BDF8",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "#3ECF8E",
  },
  {
    name: "Stripe",
    icon: SiStripe,
    color: "#635BFF",
  },
];

export default function TechIcons() {
  return (
    <div className="mt-10 mb-10">

      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
        Powered by Modern Technologies
      </p>

      <div className="mx-auto flex w-fit flex-wrap justify-center gap-4 lg:mx-0 lg:justify-start">

        {technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <div key={tech.name} className="group relative">
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-border/60
                  bg-background/70
                  backdrop-blur-xl
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-1.5
                  hover:scale-105
                  group-hover:border-primary/40
                  group-hover:shadow-[0_12px_35px_rgba(59,130,246,.18)]
                "
              >
                <Icon
                  size={28}
                  aria-label={tech.name}
                  title={tech.name}
                  style={{
                    color: tech.color,
                  }}
                />
              </div>

              {/* Tooltip */}

              <div
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-full
                  z-20
                  mt-3
                  -translate-x-1/2
                  whitespace-nowrap
                  rounded-lg
                  border
                  border-border/60
                  bg-background/95
                  px-3
                  py-1.5
                  text-xs
                  font-medium
                  opacity-0
                  shadow-xl
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  group-hover:translate-y-1
                  group-hover:opacity-100
                "
              >
                {tech.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
