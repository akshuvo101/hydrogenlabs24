
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiSupabase,
  SiLangchain,
  SiLanggraph,
  SiGooglegemini,
} from "react-icons/si";

const technologies = [
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "",
    className: "text-black dark:text-white",
  },
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38BDF8",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#5FA04E",
  },
  {
    name: "Express.js",
    icon: SiExpress,
    color: "#555555",
  },
  {
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "#3ECF8E",
  },
  {
    name: "Google Gemini",
    icon: SiGooglegemini,
    color: "#8E75FF",
  },
  {
    name: "LangChain",
    icon: SiLangchain,
    color: "#1C9B72",
  },
  {
    name: "LangGraph",
    icon: SiLanggraph,
    color: "#1C9B72",
  },
];

export default function TechIcons() {
  return (
    <div className="mt-10 mb-10">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
        Built with Modern Technologies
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
                  className={tech.className ?? ""}
                  style={
                    tech.color
                      ? { color: tech.color }
                      : undefined
                  }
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
