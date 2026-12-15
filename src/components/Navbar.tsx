import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Briefcase, Home as HomeIcon, Mail, Menu, Moon, Sun, User, X } from "lucide-react";
import ThemeLamp from "@/components/ThemeLamp";
import { useTheme } from "@/context/ThemeContext";

export type NavSectionId = "Home" | "about" | "showcase" | "contact";

interface NavbarProps {
  activeSection: NavSectionId;
  time: string;
  mobileMenu: boolean;
  onToggleMobileMenu: () => void;
  onNavigateSection: (id: NavSectionId) => void;
}

const navItems: { id: NavSectionId; label: string; icon: typeof HomeIcon }[] = [
  { id: "Home", label: "Home", icon: HomeIcon },
  { id: "about", label: "About", icon: User },
  { id: "showcase", label: "Showcase", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

interface MagneticNavButtonProps {
  label: string;
  icon: typeof HomeIcon;
  isActive: boolean;
  isLight: boolean;
  onClick: () => void;
}

function MagneticNavButton({
  label,
  icon: Icon,
  isActive,
  isLight,
  onClick,
}: MagneticNavButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    const clampedX = Math.max(-10, Math.min(10, offsetX * 0.28));
    const clampedY = Math.max(-4, Math.min(4, offsetY * 0.25));
    rawX.set(clampedX);
    rawY.set(clampedY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`flex items-center gap-2.5 px-5 lg:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-[13px] font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
        isActive
          ? isLight
            ? "bg-[#1E293B] text-white shadow-sm"
            : "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
          : isLight
            ? "text-[#334155] hover:text-[#1E293B] hover:bg-[#CCD6E2]/45"
            : "text-[#CBD5E1]/75 hover:text-white hover:bg-white/[0.08]"
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </motion.button>
  );
}

export default function Navbar({
  activeSection,
  time,
  mobileMenu,
  onToggleMobileMenu,
  onNavigateSection,
}: NavbarProps) {
  const { isLight, toggleTheme } = useTheme();
  const themeRawX = useMotionValue(0);
  const themeRawY = useMotionValue(0);
  const themeX = useSpring(themeRawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const themeY = useSpring(themeRawY, { stiffness: 320, damping: 22, mass: 0.4 });

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-12 py-3.5 md:py-4 pointer-events-none">
      {/* Left spacer to keep pill centered on desktop */}
      <div className="hidden md:flex items-center gap-3 min-w-[120px]" />

      {/* Center Floating Pill Navbar — wider, taller, blends seamlessly with website background */}
      <div
        className={`pointer-events-auto hidden md:flex items-center gap-1.5 px-2.5 py-2 rounded-full border backdrop-blur-xl transition-all duration-500 ${
          isLight
            ? "bg-white/80 border-[#334155]/15 shadow-[0_8px_30px_rgba(30,41,59,0.08)]"
            : "bg-black/55 border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
        }`}
      >
        <ul className="flex items-center gap-1.5">
          {navItems.map((item) => (
            <li key={item.id}>
              <MagneticNavButton
                label={item.label}
                icon={item.icon}
                isActive={activeSection === item.id}
                isLight={isLight}
                onClick={() => onNavigateSection(item.id)}
              />
            </li>
          ))}
        </ul>

        {/* Subtle divider + Moon/Sun Theme Toggle */}
        <div
          className={`mx-1.5 h-5 w-px ${
            isLight ? "bg-[#334155]/20" : "bg-white/15"
          }`}
        />

        <motion.button
          type="button"
          style={{ x: themeX, y: themeY }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const dx = e.clientX - (rect.left + rect.width / 2);
            const dy = e.clientY - (rect.top + rect.height / 2);
            themeRawX.set(Math.max(-6, Math.min(6, dx * 0.25)));
            themeRawY.set(Math.max(-4, Math.min(4, dy * 0.25)));
          }}
          onMouseLeave={() => {
            themeRawX.set(0);
            themeRawY.set(0);
          }}
          onClick={toggleTheme}
          aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
          title={isLight ? "Dark Mode" : "Light Mode"}
          className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 cursor-pointer ${
            isLight
              ? "text-[#1E293B] hover:bg-[#CCD6E2]/45"
              : "text-[#CBD5E1]/85 hover:text-white hover:bg-white/10"
          }`}
        >
          {isLight ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
        </motion.button>
      </div>

      {/* Right side: Digital Clock + ThemeLamp + Mobile Controls */}
      <div className="pointer-events-auto ml-auto md:ml-0 flex items-center justify-end gap-2.5 sm:gap-4 shrink-0 md:min-w-[120px]">
        <div
          className={`hidden min-[350px]:block text-[9px] md:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase transition-colors duration-500 ${
            isLight ? "text-[#334155]" : "text-[#CBD5E1]/70"
          }`}
        >
          {time}
        </div>

        <ThemeLamp />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
          className={`md:hidden flex items-center justify-center w-8 h-8 rounded-full border transition-colors cursor-pointer ${
            isLight
              ? "border-[#334155]/20 bg-white/80 text-[#1E293B]"
              : "border-white/15 bg-black/60 text-[#CBD5E1]"
          }`}
        >
          {isLight ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label={mobileMenu ? "Close menu" : "Open menu"}
          className={`md:hidden z-50 transition-colors duration-300 cursor-pointer ${
            isLight ? "text-[#1E293B]" : "text-white"
          }`}
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
