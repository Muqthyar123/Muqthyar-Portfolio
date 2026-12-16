import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownLeft } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { EASE_PREMIUM } from "@/animations/motionVariants";

interface WelcomeScreenProps {
  onComplete?: () => void;
  onContact?: () => void;
}

const SEQUENCE_WORDS = [
  "PORTFOLIO", // 0.0 - 0.5s: Initial PORTFOLIO composition
  "MEERA MUQTHYAR", // 0.5 - 1.6s: Quick entrance, then hold
  "DEVELOPER", // 1.65s: Fast morph begins
  "PEVELOPER",
  "PORELOPER",
  "PORTLOPER",
  "PORTFOPER",
  "PORTFOLER",
  "PORTFOLIR",
  "PORTFOLIO", // 3.0s: Final settled PORTFOLIO
] as const;

const PORTRAIT_CONTOUR_PATH =
  "M 0.3637 0.1025 L 0.3519 0.1123 L 0.3391 0.1137 L 0.3355 0.122 L 0.3081 0.1353 L 0.2935 0.1499 L 0.2935 0.1611 L 0.2808 0.1715 L 0.2799 0.1883 L 0.2625 0.1994 L 0.2498 0.2615 L 0.2735 0.3319 L 0.2634 0.3543 L 0.2662 0.3745 L 0.2844 0.4059 L 0.3108 0.4351 L 0.3236 0.4414 L 0.3473 0.4435 L 0.3665 0.4582 L 0.3765 0.5307 L 0.3336 0.5746 L 0.289 0.606 L 0.2179 0.6304 L 0.0547 0.675 L 0.0 0.696 L 0.0 0.9993 L 0.9991 0.9993 L 0.9991 0.6722 L 0.8715 0.6346 L 0.7612 0.5934 L 0.7028 0.5544 L 0.6773 0.5286 L 0.67 0.5132 L 0.6709 0.5056 L 0.7028 0.4596 L 0.7192 0.355 L 0.7247 0.3452 L 0.7238 0.3271 L 0.7119 0.3187 L 0.7101 0.3068 L 0.7302 0.2287 L 0.7229 0.1897 L 0.7156 0.1813 L 0.7201 0.1681 L 0.7119 0.1548 L 0.6983 0.1485 L 0.6901 0.1346 L 0.6545 0.1039 L 0.6345 0.0934 L 0.5971 0.0865 L 0.5861 0.0802 L 0.4704 0.076 L 0.4531 0.0823 L 0.4357 0.0802 L 0.4221 0.0865 L 0.402 0.0879 Z";

export default function WelcomeScreen({ onComplete, onContact }: WelcomeScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const clipId = useId().replace(/:/g, "");
  const [stepIndex, setStepIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [showPortrait, setShowPortrait] = useState(false);

  const activeWord = SEQUENCE_WORDS[stepIndex];
  const isInitialPhase = stepIndex === 0;
  const isNamePhase = stepIndex === 1;
  const isMorphPhase = stepIndex >= 2;
  const isFinalPortfolio = isInitialPhase || (isMorphPhase && activeWord === "PORTFOLIO");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStepIndex(SEQUENCE_WORDS.length - 1);
      setShowDetails(true);
      setShowPortrait(true);
      return;
    }

    const timers: number[] = [];

    // Reference animation timing:
    // 0.0-0.5s: Initial PORTFOLIO composition already visible (stepIndex 0)
    // 0.5-1.6s: MEERA MUQTHYAR appears quickly and holds (stepIndex 1)
    // 1.65-3.0s: DEVELOPER morphs rapidly into PORTFOLIO (steps 2..9)
    // 3.0-3.8s: PORTFOLIO remains stable on screen
    // 3.8-4.2s: Subtitle fades in smoothly
    // 4.0-4.6s: Portrait moves upward into view
    // 4.6-6.1s: Final composition remains visible
    const schedule = [
      { idx: 1, ms: 500 }, // MEERA MUQTHYAR
      { idx: 2, ms: 1650 }, // DEVELOPER
      { idx: 3, ms: 1840 }, // PEVELOPER
      { idx: 4, ms: 2030 }, // PORELOPER
      { idx: 5, ms: 2220 }, // PORTLOPER
      { idx: 6, ms: 2410 }, // PORTFOPER
      { idx: 7, ms: 2600 }, // PORTFOLER
      { idx: 8, ms: 2790 }, // PORTFOLIR
      { idx: 9, ms: 2980 }, // PORTFOLIO
    ];

    schedule.forEach(({ idx, ms }) => {
      timers.push(window.setTimeout(() => setStepIndex(idx), ms));
    });

    timers.push(window.setTimeout(() => setShowDetails(true), 3800));
    timers.push(window.setTimeout(() => setShowPortrait(true), 4000));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion]);

  const portraitSrc = `${import.meta.env.BASE_URL}assets/meera-muqthyar-style-image.png`;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.015,
        transition: {
          duration: 0.45,
          ease: EASE_PREMIUM,
        },
      }}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black text-white overflow-hidden select-none font-sans"
      style={{
        background:
          "radial-gradient(circle at 50% 44%, #090a0d 0%, #030305 46%, #000000 100%)",
      }}
    >
      {/* Hidden SVG normalized silhouette contour for crisp separation against PORTFOLIO text */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={PORTRAIT_CONTOUR_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Center composition positioned above midline so portrait hair rises cleanly above PORTFOLIO */}
      <div className="relative z-10 w-full max-w-[1380px] px-4 sm:px-10 md:px-14 flex flex-col items-center justify-center -translate-y-[22vh] sm:-translate-y-[10vh] md:-translate-y-[11vh]">
        {/* Oversized Word Stage */}
        <div className="relative w-full flex items-center justify-center min-h-[120px] sm:min-h-[190px]">
          <AnimatePresence mode="wait">
            {isInitialPhase ? (
              <motion.h1
                key="INITIAL_PORTFOLIO"
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02, transition: { duration: 0.14 } }}
                className="font-black uppercase leading-[0.88] tracking-[-0.03em] text-center whitespace-nowrap bg-gradient-to-b from-white via-[#dce3ec] to-[#64748b] bg-clip-text text-transparent text-[clamp(48px,15.2vw,230px)]"
              >
                PORTFOLIO
              </motion.h1>
            ) : isNamePhase ? (
              <motion.h1
                key="MEERA_MUQTHYAR"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.03, transition: { duration: 0.14 } }
                }
                transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                className="font-black uppercase leading-[0.92] tracking-[-0.02em] text-center bg-gradient-to-b from-white via-[#dce3ec] to-[#64748b] bg-clip-text text-transparent text-[clamp(34px,8.5vw,136px)]"
              >
                MEERA MUQTHYAR
              </motion.h1>
            ) : (
              <motion.h1
                key="MORPH_WORD"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.16, ease: EASE_PREMIUM }}
                aria-label={activeWord}
                className={`font-black uppercase leading-[0.88] tracking-[-0.03em] text-center whitespace-nowrap bg-gradient-to-b from-white via-[#dce3ec] to-[#64748b] bg-clip-text text-transparent ${
                  isFinalPortfolio
                    ? "text-[clamp(48px,15.2vw,230px)]"
                    : "text-[clamp(44px,13.8vw,210px)]"
                }`}
              >
                {activeWord}
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        {/* Subtitle & Controls tucked right below PORTFOLIO (3.8-4.2s smooth fade-in) */}
        <div
          className={`relative z-30 sm:z-auto w-full mt-2 sm:mt-2 px-2 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 transition-all duration-400 ${
            showDetails && isMorphPhase
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <p className="text-lg sm:text-2xl md:text-[26px] tracking-tight text-white/90 text-center sm:text-left">
            <span className="font-bold text-white">Full-Stack</span>{" "}
            <span className="font-light italic text-white/80">Developer</span>
          </p>

          <div className="flex items-center gap-3 pointer-events-auto relative z-30">
            <button
              type="button"
              onClick={onComplete}
              aria-label="Enter portfolio"
              title="Enter Portfolio"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md flex items-center justify-center text-white/75 hover:text-white hover:border-white/35 hover:bg-white/10 transition-all duration-200 cursor-pointer"
            >
              <ArrowDownLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (onContact) {
                  onContact();
                } else if (onComplete) {
                  onComplete();
                }
              }}
              className="px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md text-xs sm:text-sm italic font-normal tracking-wide text-white/85 hover:text-white hover:border-white/35 hover:bg-white/10 transition-all duration-200 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Monochrome Portrait Rising Upward from Bottom Edge IN FRONT of PORTFOLIO (4.0-4.6s) */}
      {/* Mounted from t=0 so the portrait preloads smoothly during the initial word morph */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1, y: "0%" }
            : { opacity: 0, y: "105%" }
        }
        animate={
          showPortrait || prefersReducedMotion
            ? { opacity: 1, y: "0%" }
            : { opacity: 0, y: "105%" }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center items-end will-change-transform"
      >
        <div className="relative flex justify-center items-end h-[64vh] sm:h-[84vh] md:h-[92vh] max-h-[860px] aspect-[1097/1434]">
          <img
            src={portraitSrc}
            alt="Shaik Meera Muqthyar"
            loading="eager"
            decoding="sync"
            className="w-full h-full object-contain object-bottom"
            style={{
              clipPath: `url(#${clipId})`,
              filter: "contrast(1.06) brightness(0.96)",
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 8%, rgba(0,0,0,1) 20%)",
              maskImage:
                "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 8%, rgba(0,0,0,1) 20%)",
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
