"use client";

import CountUp from "react-countup";
import {
  FolderGit2,
  LayoutTemplate,
  Globe,
  Users,
} from "lucide-react";

const stats = [
  {
    icon: LayoutTemplate,
    value: 10,
    suffix: "+",
    label: "Premium Templates",
  },
  {
    icon: FolderGit2,
    value: 20,
    suffix: "+",
    label: "Projects Built",
  },
  {
    icon: Globe,
    value: 100,
    suffix: "%",
    label: "Responsive Design",
  },
  {
    icon: Users,
    value: 15,
    suffix: "+",
    label: "Happy Clients",
  },
];

export default function Stats() {
  return (
    <section className="mt-0">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-[0_20px_60px_rgba(59,130,246,0.15)] sm:p-4"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-pink-500/10 opacity-0 transition duration-500 group-hover:opacity-100" />

              <div className="relative z-10 mb-2 flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg transition group-hover:scale-110 sm:mb-3 sm:h-10 sm:w-10">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>

              <h3 className="relative z-10 text-xl font-extrabold sm:text-2xl">
                <CountUp
                  end={item.value}
                  duration={2.5}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {item.suffix}
              </h3>

              <p className="relative z-10 mt-1 text-xs text-muted-foreground sm:text-sm">
                {item.label}
              </p>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 group-hover:w-full" />
            </div>
          );
        })}
      </div>
    </section>
  );
}