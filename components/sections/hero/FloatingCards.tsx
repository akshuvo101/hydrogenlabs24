"use client";

import { Gauge, Globe, Smartphone } from "lucide-react";

const cards = [
  {
    title: "Fast Performance",
    description: "Lightning-fast loading",
    icon: Gauge,
    color: "from-cyan-500 to-blue-500",
    className: "left-0 top-12 -translate-x-16 xl:-translate-x-32",
    animation: "animate-card-delay-1",
  },
  {
    title: "SEO Optimized",
    description: "Search engine ready",
    icon: Globe,
    color: "from-violet-500 to-fuchsia-500",
    className: "right-0 top-16 translate-x-16 xl:translate-x-32",
    animation: "animate-card-delay-2",
  },
  {
    title: "Fully Responsive",
    description: "Desktop • Tablet • Mobile",
    icon: Smartphone,
    color: "from-blue-500 to-indigo-500",
    className: "-bottom-8 left-1/2 -translate-x-1/2",
    animation: "animate-card-delay-3",
  },
];

export default function FloatingCards() {
  return (
    <>
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`
              absolute
              ${card.className}
              ${card.animation}
              animate-card-float
              hidden
              lg:flex
              items-center
              gap-3
              rounded-xl
              border
              border-white/10
              bg-background/65
              px-2
              py-2
              shadow-xl
              backdrop-blur-md
              z-30
              will-change-transform
            `}
          >
            {/* Icon */}
            <div
              className={`
                flex
                h-5
                w-5
                items-center
                justify-center
                rounded-lg
                bg-gradient-to-r
                ${card.color}
                text-white
                shadow-sm
              `}
            >
              <Icon size={18} />
            </div>

            {/* Content */}
            <div>
              <p className="text-[13px] font-semibold leading-tight text-foreground">
                {card.title}
              </p>

              <p className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
                {card.description}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
}