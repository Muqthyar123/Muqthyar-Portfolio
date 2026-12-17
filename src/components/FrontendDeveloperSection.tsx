import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/context/ThemeContext";
import HeroVisual from "./HeroVisual";

const BandCard = lazy(() => import("./BandCard"));

export default function FrontendDeveloperSection() {
  const { isLight } = useTheme();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });

  const [displayMode, setDisplayMode] = useState<"image" | "card">("image");
  const [goAbout, setGoAbout] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (goAbout) {
      const t = setTimeout(() => {
        navigate("/about");
      }, 900);
      return () => clearTimeout(t);
    }
  }, [goAbout, navigate]);

  return (
    <motion.section
      ref={ref}
      id="frontend"
      initial={{
        x: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
      }}
      animate={
        goAbout
          ? {
              x: "-40vw",
              scale: 0.92,
              opacity: 0,
              filter: "blur(8px)",
            }
          : {
              x: 0,
              scale: 1,
              opacity: 1,
              filter: "blur(0px)",
            }
      }
      transition={{
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative w-full min-h-screen overflow-hidden flex flex-col lg:flex-row items-center justify-between px-6 md:px-16 pt-16 md:pt-28 pb-12 select-none transition-colors duration-500 ${
        isLight ? "bg-white text-[#1E293B]" : "bg-black text-[#CBD5E1]"
      }`}
    >
      {/* TEXT */}
      <div className="relative z-10 max-w-2xl">
        <motion.div className="flex items-center mb-6">
          <motion.span
            animate={{
              width: ["0ch", "34ch", "34ch", "0ch"],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.3, 0.8, 1],
            }}
            className={`inline-block overflow-hidden whitespace-nowrap text-[11px] tracking-[0.3em] uppercase font-mono transition-colors duration-500 ${
              isLight ? "text-[#334155]" : "text-[#CCD6E2]/65"
            }`}
          >
            ✦ Ready To Build &amp; Research
          </motion.span>

          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className={`font-mono ml-[2px] ${
              isLight ? "text-[#3898FF]" : "text-[#3898FF]"
            }`}
          >
            |
          </motion.span>
        </motion.div>

        <div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 50 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className={`font-extrabold leading-[1.05] tracking-tight text-[clamp(52px,8.5vw,116px)] transition-colors duration-500 ${
              isLight ? "text-[#1E293B]" : "text-white"
            }`}
          >
            Full-Stack
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, x: -80, rotate: -4 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: -80, rotate: -4 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`font-extrabold leading-[1.05] tracking-tight text-[clamp(52px,8.5vw,116px)] mb-6 transition-colors duration-500 ${
              isLight ? "text-[#334155]/75" : "text-[#CBD5E1]/75"
            }`}
          >
            Developer
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.45 }}
          className={`relative text-sm sm:text-base lg:text-xl leading-relaxed max-w-md font-[Poppins] font-medium tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r animate-[shine_4s_linear_infinite] ${
            isLight
              ? "from-[#1E293B] via-[#3898FF] to-[#1E293B]"
              : "from-[#CBD5E1] via-[#3898FF] to-[#CCD6E2]"
          }`}
        >
          Knowledge in Java, JavaScript, React.js, FastAPI, and MongoDB, with hands-on experience in Full-Stack Development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, delay: 0.65 }}
          className="mt-6 flex flex-wrap gap-3.5"
        >
          {["Java", "React.js", "JavaScript", "FastAPI", "MongoDB"].map((tech) => (
            <div
              key={tech}
              className={`relative group px-5 py-2.5 rounded-2xl text-sm font-medium backdrop-blur-xl border overflow-hidden transition-all duration-300 ${
                isLight
                  ? "text-[#1E293B] bg-[#CCD6E2]/30 border-[#334155]/25 shadow-sm"
                  : "text-[#CBD5E1] bg-[#0a0b0e]/85 border-white/12"
              }`}
            >
              <span
                className={`absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 bg-gradient-to-r to-transparent ${
                  isLight
                    ? "from-[#3898FF]/15 via-[#3898FF]/5"
                    : "from-[#3898FF]/25 via-[#3898FF]/10"
                }`}
              />
              <span
                className={`absolute inset-0 rounded-2xl border opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  isLight ? "border-[#3898FF]/50" : "border-[#3898FF]/60"
                }`}
              />
              <span className="relative z-10">{tech}</span>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-col [@media(min-width:540px)]:flex-row items-start md:items-center gap-4">
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.75 }}
            onClick={() => setDisplayMode((mode) => (mode === "image" ? "card" : "image"))}
            aria-pressed={displayMode === "card"}
            className={`inline-flex items-center gap-2 border px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold transition-all duration-200 rounded-full relative z-20 cursor-pointer ${
              isLight
                ? "border-[#1E293B] text-[#1E293B] hover:bg-[#1E293B] hover:text-white"
                : "border-[#3898FF]/80 text-[#3898FF] hover:bg-[#3898FF] hover:text-[#1E293B]"
            }`}
          >
            {displayMode === "image" ? "Show Card" : "Show Image"}
          </motion.button>

          <motion.button
            type="button"
            initial={{ opacity: 0, x: 80 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.95 }}
            onClick={() => setGoAbout(true)}
            className={`inline-flex items-center gap-2 border px-6 py-3 text-xs uppercase font-bold rounded-full transition cursor-pointer ${
              isLight
                ? "border-[#334155]/40 text-[#1E293B] hover:bg-[#1E293B] hover:text-white"
                : "border-[#CBD5E1]/30 text-[#CBD5E1] hover:bg-[#CBD5E1] hover:text-[#1E293B]"
            }`}
          >
            About Me
          </motion.button>
        </div>
      </div>

      {/* PORTRAIT SHOWCASE / 3D ID CARD HOLDER SECTION */}
      <div className="w-full lg:w-[48%] h-[420px] sm:h-[480px] md:h-[580px] mt-10 lg:mt-0 flex items-center justify-center relative z-10 pointer-events-auto">
        <AnimatePresence mode="wait">
          {displayMode === "image" ? (
            <motion.div
              key="portrait-showcase"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.97 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <HeroVisual ready={inView} exploreTarget="showcase" showDetails={false} />
            </motion.div>
          ) : (
            <motion.div
              key="id-card-showcase"
              initial={{ opacity: 0, y: -40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center relative"
            >
              <div
                className={`absolute top-4 right-4 z-30 pointer-events-none flex items-center gap-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md text-[10px] sm:text-[11px] font-mono tracking-widest uppercase animate-pulse ${
                  isLight
                    ? "bg-[#1E293B]/90 border-[#334155] text-[#3898FF] shadow-[0_6px_20px_rgba(30,41,59,0.2)]"
                    : "bg-[#1E293B]/80 border-[#CBD5E1]/20 text-[#3898FF] shadow-[0_0_20px_rgba(56,152,255,0.3)]"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#3898FF] animate-ping" />
                <span>✦ Drag ID Card</span>
              </div>
              <Suspense fallback={null}>
                <BandCard />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
