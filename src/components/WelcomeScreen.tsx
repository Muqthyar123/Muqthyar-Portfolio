import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE_PREMIUM } from "@/animations/motionVariants";

interface WelcomeScreenProps {
  onComplete?: () => void;
  onContact?: () => void;
}

const SEQUENCE_WORDS = [
  "MEERA MUQTHYAR", // 0.0 - 1.25s: Starts immediately with name
  "DEVELOPER", // 1.25s: Fast morph begins
  "PEVELOPER",
  "PORELOPER",
  "PORTLOPER",
  "PORTFOPER",
  "PORTFOLER",
  "PORTFOLIR",
  "PORTFOLIO", // 2.65s: Final settled PORTFOLIO
] as const;

export default function WelcomeScreen({ onComplete, onContact }: WelcomeScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [showPortrait, setShowPortrait] = useState(false);

  const activeWord = SEQUENCE_WORDS[stepIndex];
  const isNamePhase = stepIndex === 0;
  const isMorphPhase = stepIndex >= 1;
  const isFinalPortfolio = isMorphPhase && activeWord === "PORTFOLIO";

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

    // Sequence starts immediately on MEERA MUQTHYAR (stepIndex 0), then morphs rapidly to PORTFOLIO
    const schedule = [
      { idx: 1, ms: 1250 }, // DEVELOPER
      { idx: 2, ms: 1450 }, // PEVELOPER
      { idx: 3, ms: 1650 }, // PORELOPER
      { idx: 4, ms: 1850 }, // PORTLOPER
      { idx: 5, ms: 2050 }, // PORTFOPER
      { idx: 6, ms: 2250 }, // PORTFOLER
      { idx: 7, ms: 2450 }, // PORTFOLIR
      { idx: 8, ms: 2650 }, // PORTFOLIO
    ];

    schedule.forEach(({ idx, ms }) => {
      timers.push(window.setTimeout(() => setStepIndex(idx), ms));
    });

    // Subtitle & controls fade in cleanly (3.45s - 3.85s)
    timers.push(window.setTimeout(() => setShowDetails(true), 3450));
    // Transparent cutout portrait slides smoothly up in front of PORTFOLIO (3.65s - 4.3s)
    timers.push(window.setTimeout(() => setShowPortrait(true), 3650));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion]);

  const portraitSrc = `${import.meta.env.BASE_URL}assets/My-image-no-bag.png`;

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
      {/* Center composition positioned above midline so portrait head overlaps PORTFOLIO like the reference */}
      <div className="relative z-10 w-full max-w-[1380px] px-4 sm:px-10 md:px-14 flex flex-col items-center justify-center -translate-y-[21vh] sm:-translate-y-[10vh] md:-translate-y-[11vh]">
        {/* Oversized Word Stage */}
        <div className="relative w-full flex items-center justify-center min-h-[110px] sm:min-h-[175px]">
          <AnimatePresence mode="wait">
            {isNamePhase ? (
              <motion.h1
                key="MEERA_MUQTHYAR"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.03, transition: { duration: 0.14 } }
                }
                transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                className="font-black uppercase leading-[0.92] tracking-[-0.02em] text-center bg-gradient-to-b from-white via-[#dce3ec] to-[#64748b] bg-clip-text text-transparent text-[clamp(34px,min(8.5vw,16vh),136px)]"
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
                    ? "text-[clamp(46px,min(14.8vw,24vh),220px)]"
                    : "text-[clamp(42px,min(13.6vw,22vh),202px)]"
                }`}
              >
                {activeWord}
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        {/* Subtitle & Controls tucked right below PORTFOLIO */}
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

      {/* Transparent Monochrome Portrait Rising Upward IN FRONT of PORTFOLIO */}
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
          duration: prefersReducedMotion ? 0 : 0.65,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center items-end will-change-transform"
      >
        <div className="relative flex justify-center items-end h-[58vh] sm:h-[82vh] md:h-[88vh] max-h-[840px] aspect-[1445/1088]">
          <img
            src={portraitSrc}
            alt="Shaik Meera Muqthyar"
            loading="eager"
            decoding="sync"
            className="w-full h-full object-contain object-bottom"
            style={{
              filter: "contrast(1.06) brightness(0.96)",
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 7%, rgba(0,0,0,1) 18%)",
              maskImage:
                "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.65) 7%, rgba(0,0,0,1) 18%)",
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
