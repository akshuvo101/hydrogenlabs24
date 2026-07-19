"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const names = ["Rahim", "Alex", "Sarah", "David", "John", "Ayesha"];
const services = [
  "Next.js Website",
  "E-commerce Store",
  "Landing Page",
  "Portfolio Website",
];

const locations = ["Dhaka", "London", "New York", "Dubai", "Berlin"];

export default function LiveNotification() {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({
    name: "",
    service: "",
    location: "",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const randomName =
        names[Math.floor(Math.random() * names.length)];
      const randomService =
        services[Math.floor(Math.random() * services.length)];
      const randomLocation =
        locations[Math.floor(Math.random() * locations.length)];

      setData({
        name: randomName,
        service: randomService,
        location: randomLocation,
      });

      setVisible(true);

      setTimeout(() => setVisible(false), 4000);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -50, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: -50, y: 20 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-6 left-6 z-50"
        >
          <div className="flex items-start gap-3 rounded-xl border border-border bg-white/80 dark:bg-black/70 backdrop-blur-xl px-4 py-3 shadow-xl max-w-xs">

            {/* 🔴 Pulse Dot */}
            <div className="mt-1 h-2 w-2 rounded-full bg-green-400 animate-pulse" />

            {/* Content */}
            <div className="text-sm leading-snug">
              <p className="text-foreground">
                <span className="font-semibold">{data.name}</span>{" "}
                from{" "}
                <span className="text-muted-foreground">
                  {data.location}
                </span>
              </p>

              <p className="text-muted-foreground">
                just started{" "}
                <span className="text-primary font-medium">
                  {data.service}
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}