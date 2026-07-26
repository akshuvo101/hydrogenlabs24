export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Base Background */}
      <div className="absolute inset-0 bg-background" />

      {/* Top Left Glow */}
      <div
        className="
          absolute
          -top-44
          -left-44
          h-[32rem]
          w-[32rem]
          rounded-full
          bg-cyan-500/20
          blur-[120px]
          animate-hero-glow-1
          will-change-transform
        "
      />

      {/* Bottom Right Glow */}
      <div
        className="
          absolute
          -bottom-44
          -right-44
          h-[34rem]
          w-[34rem]
          rounded-full
          bg-violet-500/20
          blur-[140px]
          animate-hero-glow-2
          will-change-transform
        "
      />

      {/* Center Glow */}
      <div
        className="
          absolute
          left-1/2
          top-1/3
          h-[24rem]
          w-[24rem]
          -translate-x-1/2
          rounded-full
          bg-blue-500/10
          blur-[100px]
          animate-hero-glow-3
          will-change-transform
        "
      />

      {/* Radial Highlight */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_65%)]
          dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_65%)]
        "
      />

      {/* Grid */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.035]
          dark:opacity-[0.06]
          bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)]
          bg-[size:72px_72px]
        "
      />

      {/* Bottom Fade */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-40
          bg-gradient-to-t
          from-background
          via-background/70
          to-transparent
        "
      />
    </div>
  );
}