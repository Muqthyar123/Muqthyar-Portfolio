import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";
import type { NavSectionId } from "@/components/Navbar";

interface MobileMenuProps {
  isOpen: boolean;
  time: string;
  activeSection: NavSectionId;
  onNavigateSection: (id: NavSectionId) => void;
  onClose: () => void;
}

const navItems: { id: NavSectionId; label: string }[] = [
  { id: "Home", label: "Home" },
  { id: "about", label: "About" },
  { id: "showcase", label: "Showcase" },
  { id: "contact", label: "Contact" },
];

export default function MobileMenu({
  isOpen,
  time,
  activeSection,
  onNavigateSection,
  onClose,
}: MobileMenuProps) {
  const { isLight } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
          className={`fixed inset-0 z-40 backdrop-blur-xl flex flex-col items-center justify-center gap-10 uppercase tracking-[0.3em] text-sm md:hidden transition-colors duration-500 ${
            isLight ? "bg-white/95 text-[#1E293B]" : "bg-black/95 text-[#CBD5E1]"
          }`}
        >
          <div className="absolute top-28 text-center">
            <p
              className={`text-[10px] tracking-[0.3em] mb-2 ${
                isLight ? "text-[#334155]/60" : "text-[#CBD5E1]/40"
              }`}
            >
              TIME
            </p>
            <h2 className="text-2xl tracking-widest font-semibold">{time}</h2>
          </div>

          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigateSection(item.id);
                  onClose();
                }}
                className={`relative uppercase tracking-[0.3em] cursor-pointer after:absolute after:left-0 after:-bottom-2 after:h-[1px] after:transition-all hover:after:w-full ${
                  isActive ? "after:w-full font-semibold text-[#3898FF]" : "after:w-0"
                } ${isLight ? "after:bg-[#1E293B]" : "after:bg-[#CBD5E1]"}`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="flex items-center gap-4 mt-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 ${
                isLight
                  ? "bg-[#CCD6E2]/40 border-[#334155]/30 text-[#1E293B] hover:bg-[#334155]/20"
                  : "bg-[#1E293B]/60 border-[#CBD5E1]/20 text-[#CBD5E1] hover:bg-[#334155]/60"
              }`}
            >
              <FaGithub size={20} />
            </a>

            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#FFA116]/10 border border-[#FFA116]/30 text-[#FFA116] hover:bg-[#FFA116]/20 transition-all duration-200"
            >
              <SiLeetcode size={18} />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-[#3898FF]/10 border border-[#3898FF]/30 text-[#3898FF] hover:bg-[#3898FF]/20 transition-all duration-200"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
