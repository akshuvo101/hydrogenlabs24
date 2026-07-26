"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

import DesktopFrame from "./DesktopFrame";
import { useIsLg } from "./use-is-lg";

const PhoneFrame = dynamic(() => import("./PhoneFrame"), { ssr: false });
const FloatingCards = dynamic(() => import("./FloatingCards"), { ssr: false });

export default function HeroDevices() {
  const isLg = useIsLg();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="
        relative
        mx-auto
        flex
        w-full
        max-w-[760px]
        items-center
        justify-center
        translate-x-0
        lg:-translate-x-8
        xl:-translate-x-10
        will-change-opacity
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[500px]
            w-[500px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-gradient-to-r
            from-cyan-500/10
            via-blue-500/10
            to-violet-500/10
            blur-[100px]
            will-change-transform
          "
        />
      </div>

      {/* Desktop */}
      <div className="relative z-10 w-full">
        <DesktopFrame />
      </div>

      {/* Mobile Device — desktop only */}
      {isLg ? (
        <div
          className="
            absolute
            -bottom-6
            right-[-20px]
            z-20
            md:right-[-45px]
            lg:right-[-65px]
            xl:right-[-90px]
            2xl:right-[-110px]
          "
        >
          <PhoneFrame />
        </div>
      ) : null}

      {/* Floating Cards — desktop only */}
      {isLg ? <FloatingCards /> : null}
    </motion.div>
  );
}
