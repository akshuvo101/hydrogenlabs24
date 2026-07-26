"use client";

import Image from "next/image";

export default function DesktopFrame() {
  return (
    <div
      className="
        relative
        mx-auto
        w-[92%]
        sm:w-[88%]
        md:w-full
        max-w-[700px]
        animate-hero-device-enter
        will-change-transform
      "
    >
      {/* Glow */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-[42px]
          bg-gradient-to-r
          from-cyan-500/10
          via-blue-500/10
          to-violet-500/10
          blur-xl
        "
      />

      {/* Device */}
      <div
        className="
          relative
          rounded-[34px]
          border
          border-white/10
          bg-neutral-900
          p-3
          shadow-2xl
        "
      >
        {/* Camera */}
        <div className="absolute left-1/2 top-2 h-2 w-24 -translate-x-1/2 rounded-full bg-neutral-700" />

        {/* Screen */}
        <div className="overflow-hidden rounded-[24px] bg-black">
          <Image
            src="/hero-desk-3.webp"
            alt="Webtila Desktop Preview"
            width={1400}
            height={900}
            priority
            fetchPriority="high"
            quality={70}
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 88vw, 700px"
            className="block h-auto w-full object-cover"
          />
        </div>
      </div>

      {/* Base */}
      <div className="mx-auto h-3 w-40 rounded-b-full bg-gradient-to-r from-neutral-500 via-neutral-300 to-neutral-500" />

      {/* Shadow */}
      <div className="mx-auto mt-2 h-6 w-60 rounded-full bg-black/15 blur-lg" />
    </div>
  );
}
