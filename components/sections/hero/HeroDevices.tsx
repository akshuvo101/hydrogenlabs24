import DesktopFrame from "./DesktopFrame";
import FloatingCards from "./FloatingCards";
import PhoneFrame from "./PhoneFrame";

export default function HeroDevices() {
  return (
    <div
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
      <div
        className="
          absolute
          -bottom-6
          right-[-20px]
          z-20
          hidden
          md:right-[-45px]
          lg:right-[-65px]
          lg:block
          xl:right-[-90px]
          2xl:right-[-110px]
        "
      >
        <PhoneFrame />
      </div>

      {/* Floating Cards — desktop only */}
      <FloatingCards />
    </div>
  );
}
