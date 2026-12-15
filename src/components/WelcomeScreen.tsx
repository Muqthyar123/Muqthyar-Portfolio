import { motion } from "framer-motion";
import { Code2, Globe, User } from "lucide-react";
import { useEffect } from "react";
import { EASE_PREMIUM, iconPopIn, staggerContainer } from "@/animations/motionVariants";

export default function WelcomeScreen() {
  const icons = [Code2, User, Globe];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: {
          duration: 0.35,
          ease: EASE_PREMIUM,
        },
      }}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black overflow-hidden p-5"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[420px] h-[420px] blur-[120px] rounded-full"
          style={{ backgroundColor: "var(--palette-accent-primary-10)" }}
        />
        <div
          className="absolute bottom-[-150px] right-[-80px] w-[300px] h-[300px] blur-[100px] rounded-full"
          style={{ backgroundColor: "var(--palette-text-primary-15)" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.35,
          ease: EASE_PREMIUM,
        }}
        className="relative text-center text-[#CBD5E1] flex flex-col items-center gap-5 w-full max-w-[360px]"
      >
        {/* Staggered Icons */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex gap-4 items-center justify-center"
        >
          {icons.map((Icon, i) => (
            <motion.div
              key={i}
              variants={iconPopIn}
              whileHover={{ scale: 1.08 }}
              className="w-[48px] h-[48px] rounded-full border border-[#CBD5E1]/15 flex items-center justify-center bg-[#1E293B]/60 backdrop-blur-md shadow-[0_0_25px_rgba(56,152,255,0.12)]"
            >
              <Icon size={20} className="text-[#CBD5E1]" />
            </motion.div>
          ))}
        </motion.div>

        {/* Text Reveal */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <motion.span
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.15,
                duration: 0.35,
                ease: EASE_PREMIUM,
              }}
              className="text-[clamp(22px,5vw,34px)] font-black tracking-tight text-white"
            >
              Welcome
            </motion.span>

            <motion.span
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.25,
                duration: 0.35,
                ease: EASE_PREMIUM,
              }}
              className="text-[clamp(22px,5vw,34px)] font-black tracking-tight text-[#CBD5E1]"
            >
              to my
            </motion.span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.35,
              duration: 0.4,
              ease: EASE_PREMIUM,
            }}
            className="text-[clamp(24px,6vw,38px)] font-black tracking-tight leading-tight text-center bg-gradient-to-r from-[#CBD5E1] via-[#3898FF] to-[#CCD6E2] bg-clip-text text-transparent"
          >
            Portfolio Website
          </motion.h1>
        </div>
      </motion.div>
    </motion.div>
  );
}
