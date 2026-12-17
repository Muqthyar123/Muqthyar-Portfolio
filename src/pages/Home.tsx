import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import WelcomeScreen from "@/components/WelcomeScreen";
import Navbar, { type NavSectionId } from "@/components/Navbar";
import MobileMenu from "@/components/MobileMenu";
import AnimatedComputerSetup from "@/components/AnimatedComputerSetup";
import FrontendDeveloperSection from "@/components/FrontendDeveloperSection";
import Showcase from "@/components/Showcase";
import ContactSection from "@/components/ContactSection";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";

let hasPlayedWelcome = false;

const randomDots = Array.from({ length: 150 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  const s2 = Math.sin(i * 93.9898 + 67.345) * 24634.6345;
  const s3 = Math.sin(i * 45.164 + 12.989) * 18493.2931;
  const x = (s1 - Math.floor(s1)) * 100;
  const y = (s2 - Math.floor(s2)) * 100;
  const r = s3 - Math.floor(s3);
  return {
    id: i,
    left: `${x.toFixed(2)}%`,
    top: `${y.toFixed(2)}%`,
    size: r > 0.75 ? 3 : r > 0.4 ? 2 : 1.5,
    opacity: 0.25 + r * 0.55,
  };
});

export default function Home() {
  const { isLight } = useTheme();
  const [showWelcome, setShowWelcome] = useState(!hasPlayedWelcome);
  const [time, setTime] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>("Home");
  const [displayed, setDisplayed] = useState(hasPlayedWelcome ? PROFILE.headline : "");
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!showWelcome) return;
    hasPlayedWelcome = true;
    const timer = setTimeout(() => setShowWelcome(false), 5800);
    return () => clearTimeout(timer);
  }, [showWelcome]);

  useEffect(() => {
    if (showWelcome || mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showWelcome, mobileMenu]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    let timerId: number | undefined;
    function type() {
      setDisplayed(PROFILE.headline.slice(0, i + 1));
      i++;
      if (i < PROFILE.headline.length) {
        timerId = window.setTimeout(type, 80);
      }
    }
    type();
    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sectionIds: NavSectionId[] = ["Home", "about", "showcase", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigateSection = (id: NavSectionId) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-500 ${
        isLight ? "bg-white text-[#1E293B]" : "bg-black text-[#CBD5E1]"
      }`}
    >
      {/* Randomly arranged stars / dots background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
      >
        {randomDots.map((dot) => (
          <span
            key={dot.id}
            className={`absolute rounded-full transition-colors duration-500 ${
              isLight ? "bg-[#1E293B]" : "bg-[#CBD5E1]"
            }`}
            style={{
              left: dot.left,
              top: dot.top,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              opacity: dot.opacity,
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {showWelcome && (
          <WelcomeScreen
            onComplete={() => setShowWelcome(false)}
            onContact={() => {
              setShowWelcome(false);
              window.setTimeout(() => {
                handleNavigateSection("contact");
              }, 350);
            }}
          />
        )}
      </AnimatePresence>

      {/* Top Scroll Progress Line — zero-lag GPU transform expanding symmetrically from center */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress, willChange: "transform" }}
        className={`fixed top-0 left-0 right-0 h-[3px] origin-center z-[60] pointer-events-none transform-gpu ${
          isLight
            ? "bg-[#1E293B] shadow-[0_0_8px_rgba(30,41,59,0.35)]"
            : "bg-white shadow-[0_0_12px_rgba(255,255,255,0.65)]"
        }`}
      />

      <Navbar
        activeSection={activeSection}
        time={time}
        mobileMenu={mobileMenu}
        onToggleMobileMenu={() => setMobileMenu((m) => !m)}
        onNavigateSection={handleNavigateSection}
      />

      <MobileMenu
        isOpen={mobileMenu}
        time={time}
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onClose={() => setMobileMenu(false)}
      />

      {/* HERO SECTION */}
      <section
        id="Home"
        className={`relative w-full min-h-screen lg:h-screen lg:min-h-[640px] overflow-hidden transition-colors duration-500 flex flex-col lg:block ${
          isLight ? "bg-white text-[#1E293B]" : "bg-black text-[#CBD5E1]"
        }`}
      >
        {/* TEXT OVERLAY */}
        <div className="relative z-10 w-full lg:h-full flex flex-col justify-between px-6 md:px-12 pt-24 pb-6 lg:pb-10 lg:pointer-events-none">
          <h1
            className={`font-sans font-extrabold tracking-tight leading-tight lg:leading-none text-[clamp(24px,3.2vw,46px)] lg:whitespace-nowrap overflow-hidden transition-all duration-300 pointer-events-none select-none ${
              isLight ? "text-[#1E293B]" : "text-white"
            }`}
          >
            {displayed || "\u00A0"}
            <span className="animate-pulse text-[#3898FF] font-mono ml-1">|</span>
          </h1>

          <div className="mt-6 md:mt-10 space-y-2.5 pointer-events-auto max-w-xl">
            <div className="h-9 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-[0.22em] border border-[#3898FF]/40 bg-[#3898FF]/10 text-[#3898FF]"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p
              className={`text-left text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug font-[Poppins] font-semibold tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r animate-[shine_4s_linear_infinite] ${
                isLight
                  ? "from-[#1E293B] via-[#3898FF] to-[#1E293B]"
                  : "from-white via-[#3898FF] to-[#CBD5E1]"
              }`}
            >
              {PROFILE.introHero}
            </p>
            {PROFILE.introBullets.map((line) => (
              <p
                key={line}
                className={`text-left text-xs sm:text-sm md:text-base font-mono tracking-widest flex items-center gap-2 transition-colors duration-500 ${
                  isLight ? "text-[#334155]" : "text-[#CCD6E2]/75"
                }`}
              >
                <span className="font-bold text-[#3898FF]">&rarr;</span> {line}
              </p>
            ))}
          </div>

          {/* Social Links — Horizontal Glass Pill Cards */}
          <div className="flex flex-wrap items-center gap-3 mt-6 pointer-events-auto">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border backdrop-blur-md text-xs sm:text-sm font-mono font-semibold tracking-wider transition-all duration-300 hover:-translate-y-0.5 ${
                isLight
                  ? "bg-[#CCD6E2]/35 border-[#334155]/30 text-[#1E293B] hover:bg-[#1E293B] hover:text-white shadow-sm"
                  : "bg-[#1E293B]/65 border-[#CBD5E1]/20 text-[#CBD5E1] hover:bg-[#334155] hover:border-[#CBD5E1]/40 hover:text-white shadow-[0_0_15px_rgba(203,213,225,0.06)]"
              }`}
            >
              <FaGithub size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-[#3898FF]/40 bg-[#3898FF]/10 backdrop-blur-md text-xs sm:text-sm font-mono font-semibold tracking-wider text-[#3898FF] hover:bg-[#3898FF] hover:text-[#1E293B] hover:border-[#3898FF] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_15px_rgba(56,152,255,0.15)]"
            >
              <FaLinkedin size={16} />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-[#FFA116]/40 bg-[#FFA116]/10 backdrop-blur-md text-xs sm:text-sm font-mono font-semibold tracking-wider text-[#FFA116] hover:bg-[#FFA116] hover:text-[#1E293B] hover:border-[#FFA116] transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_15px_rgba(255,161,22,0.15)]"
            >
              <SiLeetcode size={16} />
              <span>LeetCode</span>
            </a>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mt-8 lg:mt-auto pointer-events-none">
            <p
              className={`relative text-sm sm:text-base lg:text-2xl leading-relaxed max-w-md font-[cursive] italic font-semibold tracking-wider pointer-events-auto transition-colors duration-500 ${
                isLight ? "text-[#1E293B]" : "text-white"
              }`}
            >
              {PROFILE.tagline}
            </p>

            <button
              type="button"
              onClick={() => handleNavigateSection("about")}
              aria-label="Scroll to About section"
              className={`pointer-events-auto self-start md:self-auto inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] animate-bounce cursor-pointer ${
                isLight ? "text-[#334155]" : "text-[#CCD6E2]/70"
              }`}
            >
              <span>Scroll</span>
              <ChevronDown className="w-4 h-4 text-[#3898FF]" />
            </button>
          </div>
        </div>

        {/* ANIMATED COMPUTER WORKSTATION CENTERPIECE */}
        <div className="relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 w-full lg:w-[48%] h-auto lg:h-[85%] lg:max-h-[680px] z-20 pointer-events-auto flex items-center justify-center px-6 lg:pr-12 pb-8 lg:pb-0">
          <AnimatedComputerSetup />
        </div>
      </section>

      {/* MARQUEE */}
      <div
        className={`border-t py-5 overflow-hidden transition-colors duration-500 ${
          isLight ? "bg-[#CCD6E2]/20 border-[#334155]/15" : "bg-black border-[#CBD5E1]/10"
        }`}
      >
        <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
          {[...PROFILE.marqueeItems, ...PROFILE.marqueeItems, ...PROFILE.marqueeItems].map(
            (logo, i) => (
              <span
                key={i}
                className={`text-xs tracking-[0.3em] uppercase font-medium transition-colors duration-500 ${
                  isLight ? "text-[#334155]" : "text-[#CCD6E2]/45"
                }`}
              >
                {logo}
              </span>
            )
          )}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          animation: marquee 10s linear infinite;
        }
      `}</style>

      <section id="about">
        <FrontendDeveloperSection />
      </section>
      <section id="showcase">
        <Showcase />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </div>
  );
}
