export const projects = [
  {
    slug: "ecommerce",
    title: "Modern E-Commerce Platform",
    subtitle: "High-converting online store",
    image: "/project-1.jpg",

    problem: "Low conversions and slow performance.",
    solution: "Optimized UX + fast checkout.",

    before: ["Slow pages", "Bad UX"],
    after: ["Fast", "Clean UX"],

    result: [
      { label: "Conversion", value: "+35%" },
      { label: "Speed", value: "2x Faster" },
      { label: "Revenue", value: "+50%" },
    ],

    tech: ["Next.js", "Stripe"],
  },

  {
    slug: "3d-solar-system-simulation",
    title: "3D Solar System Simulation",
    subtitle: "Interactive educational experience",
    image: "/solar-system.png",

    problem: "No engaging way to visualize the solar system.",
    solution: "Built analytics dashboard.",

    before: [
      "Static learning resources",
      "No interactive visualization",
    ],
    after: [
      "Real-time 3D simulation",
      "Interactive planetary controls",
    ],

    result: [
      { label: "Experience", value: "Interactive" },
      { label: "Performance", value: "60 FPS" },
      { label: "Technology", value: "Three.js" },
    ],

    tech: ["Next.js", "Three.js", "TypeScript"],
  },

  {
    slug: "limarts-craftilla",
    title: "LimArt's Craftilla",
    subtitle: "Modern handmade marketplace",
    image: "/limarts-craftilla.png",

    problem: "...",
    solution: "...",

    before: [
      "Old shopping experience",
      "Limited product showcase",
    ],

    after: [
      "Modern responsive UI",
      "Premium shopping experience",
    ],

    result: [
      { label: "UX", value: "Improved" },
      { label: "Performance", value: "Optimized" },
      { label: "Responsive", value: "100%" },
    ],

    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];