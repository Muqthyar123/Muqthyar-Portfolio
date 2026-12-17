import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { EASE_PREMIUM } from "@/animations/motionVariants";

interface HeroVisualProps {
  ready?: boolean;
  exploreTarget?: string;
  showDetails?: boolean;
}

export default function HeroVisual({
  ready = true,
  exploreTarget = "about",
  showDetails = true,
}: HeroVisualProps) {
  const { isLight } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const portraitSrc = `${import.meta.env.BASE_URL}assets/My-image-no-bag.png`;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const onMove = (e: MouseEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 8,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [prefersReducedMotion]);

  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      {/* Subtle ambient glow matching site palette */}
      <div
        className={`absolute w-[280px] sm:w-[400px] h-[280px] sm:h-[360px] rounded-full blur-[95px] pointer-events-none ${
          isLight ? "bg-[#3898FF]/15" : "bg-[#3898FF]/12"
        }`}
      />

      {/* Image-2 Monochrome Portrait Composition Container */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
        animate={
          ready || prefersReducedMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 0.97 }
        }
        transition={{ duration: prefersReducedMotion ? 0 : 1.1, ease: EASE_PREMIUM }}
        className={`relative w-full max-w-[600px] min-h-[260px] sm:min-h-[320px] aspect-[16/10] rounded-3xl border overflow-hidden flex items-center justify-center transition-colors duration-500 ${
          isLight
            ? "border-[#334155]/25 shadow-[0_24px_60px_rgba(30,41,59,0.22)]"
            : "border-[#CBD5E1]/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 42%, #111318 0%, #050608 55%, #000000 100%)",
        }}
      >
        {/* Oversized Metallic PORTFOLIO Typography & Subtitle Row behind portrait */}
        <div
          className="relative z-10 w-full px-5 sm:px-8"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transform: `translate3d(${pointer.x * -0.45}px, ${pointer.y * -0.35}px, 0)`,
                  transition: "transform 0.45s ease-out",
                }
          }
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={
              ready || prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 14 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 1.35, ease: EASE_PREMIUM }}
            className="w-full"
          >
            <div className="w-full flex flex-col items-center justify-center -translate-y-[10%]">
              <h2 className="font-black uppercase leading-[0.88] tracking-[-0.03em] text-center whitespace-nowrap bg-gradient-to-b from-white via-[#dce3ec] to-[#64748b] bg-clip-text text-transparent text-[clamp(44px,8.8vw,92px)] lg:text-[clamp(54px,5.6vw,88px)]">
                PORTFOLIO
              </h2>

              {/* Full-Stack Developer & Controls tucked cleanly below POR / OLIO */}
              {showDetails && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  animate={
                    ready || prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 1.15,
                    delay: prefersReducedMotion ? 0 : 0.35,
                    ease: EASE_PREMIUM,
                  }}
                  className="w-full mt-1.5 sm:mt-2 px-1 sm:px-3 flex items-center justify-between gap-2 relative z-30"
                >
                  <p className="text-[11px] sm:text-sm md:text-[15px] tracking-tight text-white/90">
                    <span className="font-bold text-white">Full-Stack</span>{" "}
                    <span className="font-light italic text-white/80">Developer</span>
                  </p>

                  <div className="flex items-center gap-2 pointer-events-auto">
                    <button
                      type="button"
                      onClick={() => scrollToTarget(exploreTarget)}
                      aria-label="Explore section"
                      title="Explore"
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-white/20 bg-white/[0.05] backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all duration-200 cursor-pointer"
                    >
                      <ArrowDownLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToTarget("contact")}
                      className="px-3 py-1 rounded-full border border-white/20 bg-white/[0.05] backdrop-blur-md text-[10px] sm:text-xs italic font-normal tracking-wide text-white/85 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all duration-200 cursor-pointer"
                    >
                      Contact
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Slow-Motion Rising Portrait Layered IN FRONT of PORTFOLIO */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: "0%" }
              : { opacity: 0, y: "42%" }
          }
          animate={
            ready || prefersReducedMotion
              ? { opacity: 1, y: "0%" }
              : { opacity: 0, y: "42%" }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 1.9,
            delay: prefersReducedMotion ? 0 : 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center items-end h-[90%] will-change-transform"
        >
          {/* Mouse parallax wrapper separated from continuous float */}
          <div
            className="h-full aspect-[1445/1088] flex justify-center items-end"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    transform: `translate3d(${pointer.x * 0.55}px, ${pointer.y * 0.35}px, 0)`,
                    transition: "transform 0.45s ease-out",
                  }
            }
          >
            {/* Continuous Slow-Motion Ambient Float */}
            <motion.div
              animate={
                prefersReducedMotion || !ready
                  ? { y: 0 }
                  : { y: [0, -6, 0] }
              }
              transition={{
                duration: 6.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2.1,
              }}
              className="w-full h-full flex justify-center items-end"
            >
              <img
                src={portraitSrc}
                alt="Shaik Meera Muqthyar"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-contain object-bottom"
                style={{
                  filter: "contrast(1.06) brightness(0.97)",
                  WebkitMaskImage:
                    "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 7%, rgba(0,0,0,1) 18%)",
                  maskImage:
                    "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 7%, rgba(0,0,0,1) 18%)",
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
