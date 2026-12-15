import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

const PULL_THRESHOLD = 22;
const MAX_PULL = 72;

/**
 * Interactive pull-cord lamp placed beside the clock in the navbar.
 * Pulling or clicking toggles a centered downward warm golden spotlight beam
 * across the website without changing the website's Dark/Light theme.
 */
export default function ThemeLamp() {
  const { isLight, spotlightOn, toggleSpotlight } = useTheme();
  const [isDragging, setIsDragging] = useState(false);
  const [pastThreshold, setPastThreshold] = useState(false);

  const pullY = useMotionValue(0);
  const cordHeight = useTransform(pullY, (y) => 16 + Math.max(0, y));
  const lampTilt = useTransform(pullY, [0, MAX_PULL], [0, -2]);
  const bulbScale = useTransform(pullY, [0, PULL_THRESHOLD, MAX_PULL], [1, 1.12, 1.18]);

  const dragState = useRef<{
    active: boolean;
    startY: number;
    maxDy: number;
    toggledInGesture: boolean;
  }>({
    active: false,
    startY: 0,
    maxDy: 0,
    toggledInGesture: false,
  });

  const triggerSpringBack = () => {
    animate(pullY, 0, {
      type: "spring",
      stiffness: 520,
      damping: 20,
      mass: 0.7,
    });
  };

  const triggerClickPull = () => {
    toggleSpotlight();
    animate(pullY, 24, {
      duration: 0.12,
      ease: "easeOut",
      onComplete: () => {
        triggerSpringBack();
      },
    });
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragState.current.active) return;

      const rawDy = Math.max(0, e.clientY - dragState.current.startY);
      const dampedDy = rawDy <= 42 ? rawDy : 42 + (rawDy - 42) * 0.35;
      const clampedDy = Math.min(MAX_PULL, dampedDy);

      dragState.current.maxDy = Math.max(dragState.current.maxDy, rawDy);
      pullY.set(clampedDy);

      const crossed = clampedDy >= PULL_THRESHOLD;
      setPastThreshold(crossed);

      if (crossed && !dragState.current.toggledInGesture) {
        dragState.current.toggledInGesture = true;
        toggleSpotlight();
      }
    };

    const handlePointerUp = () => {
      if (!dragState.current.active) return;

      const wasTap =
        dragState.current.maxDy < 6 && !dragState.current.toggledInGesture;

      dragState.current.active = false;
      setIsDragging(false);
      setPastThreshold(false);

      if (wasTap) {
        triggerClickPull();
      } else {
        triggerSpringBack();
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [pullY, toggleSpotlight]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    dragState.current = {
      active: true,
      startY: e.clientY,
      maxDy: 0,
      toggledInGesture: false,
    };

    setIsDragging(true);
    setPastThreshold(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerClickPull();
    }
  };

  const beamVisible = spotlightOn || (isDragging && pastThreshold);

  return (
    <div
      className="relative flex flex-col items-center select-none overflow-visible group"
      title={spotlightOn ? "Pull cord to turn off spotlight" : "Pull cord to turn on spotlight"}
    >
      {/* Centered downward warm golden spotlight beam across the website (Image 3 style) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[92vw] max-w-[920px] h-[88vh] z-[15] transition-opacity duration-500 ${
          beamVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          clipPath: "polygon(47.5% 0%, 52.5% 0%, 100% 100%, 0% 100%)",
          background: isLight
            ? "linear-gradient(180deg, rgba(255, 161, 22, 0.22) 0%, rgba(255, 198, 92, 0.12) 48%, rgba(255, 161, 22, 0) 96%)"
            : "linear-gradient(180deg, rgba(255, 210, 120, 0.28) 0%, rgba(255, 161, 22, 0.14) 52%, rgba(255, 161, 22, 0) 96%)",
        }}
      />

      {/* Soft top emitter glow at center when spotlight is on */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-24 h-6 z-[16] blur-md transition-opacity duration-500 ${
          beamVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "radial-gradient(ellipse at top center, rgba(255, 214, 130, 0.65), transparent 80%)",
        }}
      />

      <div
        role="switch"
        aria-checked={spotlightOn}
        aria-label={
          spotlightOn
            ? "Center spotlight active. Pull or activate lamp cord to turn off spotlight."
            : "Center spotlight off. Pull or activate lamp cord to turn on spotlight."
        }
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        className={`relative flex items-center justify-center w-9 h-6 touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA116]/70 rounded-lg ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Local bulb glow */}
        <div
          className={`pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-20 h-14 transition-opacity duration-500 ${
            beamVisible ? "opacity-85" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at top center, rgba(255, 185, 56, 0.42) 0%, rgba(255, 161, 22, 0.12) 55%, transparent 85%)",
          }}
        />

        {/* Lamp Fixture */}
        <motion.div
          style={{ rotate: lampTilt, scale: bulbScale }}
          className="relative z-10 flex flex-col items-center origin-top"
        >
          <div
            className={`w-[2px] h-1.5 rounded-full transition-colors duration-300 ${
              isLight ? "bg-[#334155]" : "bg-[#CBD5E1]/40"
            }`}
          />

          <svg
            width="34"
            height="21"
            viewBox="0 0 32 20"
            fill="none"
            className="overflow-visible"
          >
            {beamVisible && (
              <circle
                cx="16"
                cy="15"
                r="10"
                fill="rgba(255, 185, 56, 0.45)"
                className="blur-[4px]"
              />
            )}

            <circle
              cx="16"
              cy="15.5"
              r="3.8"
              fill={beamVisible ? "#FFA116" : pastThreshold ? "#FFA116" : "#334155"}
              stroke={beamVisible ? "#FFA116" : "#CBD5E1"}
              strokeWidth="0.9"
              className="transition-all duration-300"
            />

            <path
              d="M11 3.5C11 2.12 12.12 1 13.5 1H18.5C19.88 1 21 2.12 21 3.5L26.5 13.5C26.85 14.15 26.38 14.95 25.64 14.95H6.36C5.62 14.95 5.15 14.15 5.5 13.5L11 3.5Z"
              fill="#1E293B"
              stroke={beamVisible ? "#FFA116" : "rgba(203,213,225,0.45)"}
              strokeWidth="1.2"
              className="transition-colors duration-300"
            />

            <path
              d="M12.5 3.5L9 12"
              stroke="rgba(203,213,225,0.28)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Hanging elastic pull cord + knob */}
        <motion.div
          animate={isDragging ? { y: 0 } : { y: [0, 4, 0] }}
          transition={
            isDragging
              ? { duration: 0.15 }
              : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
          }
          className="absolute top-[20px] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center px-3 pb-3"
        >
          <motion.div
            style={{ height: cordHeight }}
            className={`w-[1.5px] rounded-full transition-colors duration-200 ${
              pastThreshold || beamVisible
                ? "bg-[#FFA116]"
                : isLight
                  ? "bg-[#334155]/80"
                  : "bg-[#CBD5E1]/60"
            }`}
          />

          <div
            className={`w-2.5 h-2.5 rounded-full border transition-all duration-200 ${
              pastThreshold
                ? "scale-125 bg-[#FFA116] border-[#CBD5E1] shadow-[0_0_10px_rgba(255,161,22,0.85)]"
                : isDragging
                  ? "scale-110 bg-[#FFA116] border-[#FFA116] shadow-[0_0_8px_rgba(255,161,22,0.6)]"
                  : beamVisible
                    ? "bg-[#FFA116] border-white shadow-[0_0_10px_rgba(255,161,22,0.8)] group-hover:scale-110"
                    : isLight
                      ? "bg-[#1E293B] border-[#FFA116] shadow-[0_2px_6px_rgba(30,41,59,0.25)] group-hover:scale-110"
                      : "bg-[#CBD5E1] border-white/80 shadow-[0_0_8px_rgba(203,213,225,0.35)] group-hover:scale-110"
            }`}
          />
        </motion.div>
      </div>

      {!isDragging && (
        <span
          className={`pointer-events-none hidden md:block absolute top-11 right-0 whitespace-nowrap rounded-md px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200 border ${
            isLight
              ? "bg-[#1E293B] text-[#CBD5E1] border-[#334155] shadow-sm"
              : "bg-black/85 text-[#CBD5E1] border-white/15 backdrop-blur-md"
          }`}
        >
          {spotlightOn ? "Pull · Light Off" : "Pull · Light On"}
        </span>
      )}
    </div>
  );
}
