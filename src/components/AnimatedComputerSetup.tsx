import { useTheme } from "@/context/ThemeContext";
import ComputerMonitor from "@/three/ComputerMonitor";
import ComputerMouse from "@/three/ComputerMouse";
import ComputerTower from "@/three/ComputerTower";
import Keyboard from "@/three/Keyboard";
import ParticleBackground from "@/three/ParticleBackground";

export default function AnimatedComputerSetup() {
  const { isLight } = useTheme();

  return (
    <div className="relative w-full h-full min-h-[340px] md:min-h-[420px] flex flex-col items-center justify-center p-1 sm:p-3 select-none overflow-hidden font-sans text-[#CBD5E1]">
      <ParticleBackground isLight={isLight} />

      {/* Main workstation scene with gentle floating (6s cycle) */}
      <div className="relative z-10 w-full max-w-[580px] scale-[0.62] sm:scale-75 md:scale-[0.78] lg:scale-80 flex flex-col items-center animate-gentle-float origin-center transition-all duration-300">
        {/* Top workstation area: Monitor + CPU Tower */}
        <div className="w-full flex flex-col md:flex-row items-center md:items-end justify-center gap-5 md:gap-6 relative">
          <ComputerMonitor />
          <ComputerTower />
        </div>

        {/* Animated cable data-flow SVG connections */}
        <div className="w-full h-8 relative pointer-events-none overflow-visible">
          <svg className="w-full h-full" viewBox="0 0 600 30" fill="none">
            <path d="M 300 0 C 300 20, 480 5, 500 0" stroke="#334155" strokeWidth="2.5" />
            <path d="M 300 0 C 300 20, 480 5, 500 0" stroke="#3898FF" strokeWidth="2" strokeDasharray="4 8" className="animate-cable-flow" />

            <path d="M 220 30 C 240 10, 460 20, 490 0" stroke="#334155" strokeWidth="2" />
            <path d="M 220 30 C 240 10, 460 20, 490 0" stroke="#3898FF" strokeWidth="1.5" strokeDasharray="3 6" className="animate-cable-flow" />

            <path d="M 380 30 C 390 15, 470 15, 480 0" stroke="#334155" strokeWidth="1.5" />
            <path d="M 380 30 C 390 15, 470 15, 480 0" stroke="#FFA116" strokeWidth="1.5" strokeDasharray="2 5" className="animate-cable-flow" />
          </svg>
        </div>

        {/* Desk surface area: Keyboard & Mouse */}
        <div className="w-full flex items-end justify-center gap-4 sm:gap-8 pt-1 relative">
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[75%] h-6 bg-[#3898FF]/25 blur-lg rounded-full pointer-events-none" />
          <Keyboard />
          <ComputerMouse />
        </div>

        {/* Desk surface shadow */}
        <div
          className={`w-[90%] h-6 mt-3 blur-xl rounded-full pointer-events-none transition-colors duration-500 ${
            isLight ? "bg-[#1E293B]/20" : "bg-black/70"
          }`}
        />
      </div>

      <style>{`
        @keyframes breatheGlow {
          0%, 100% { opacity: 0.35; filter: drop-shadow(0 0 25px rgba(56, 152, 255, 0.25)); }
          50% { opacity: 0.65; filter: drop-shadow(0 0 45px rgba(56, 152, 255, 0.45)); }
        }
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes particleDrift {
          0% { transform: translateY(0px) scale(0.8); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translateY(-440px) scale(1.2); opacity: 0; }
        }
        @keyframes glassSweep {
          0% { transform: translateX(-150%) rotate(25deg); }
          25%, 100% { transform: translateX(250%) rotate(25deg); }
        }
        @keyframes codeScrollUp {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        @keyframes spinFan {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes actBlink {
          0%, 100% { opacity: 0.2; }
          15%, 25% { opacity: 1; }
          35%, 65% { opacity: 0.3; }
          75%, 85% { opacity: 0.95; }
        }
        @keyframes cableFlow {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes keyRipple {
          0%, 100% { background-color: rgba(30, 41, 59, 1); border-color: rgba(51, 65, 85, 0.75); color: #CBD5E1; box-shadow: 0 2px 4px rgba(0,0,0,0.5); }
          50% { background-color: rgba(56, 152, 255, 0.32); border-color: rgba(56, 152, 255, 0.9); color: #ffffff; box-shadow: 0 0 10px rgba(56, 152, 255, 0.75); }
        }
        @keyframes scrollWheel {
          0%, 100% { transform: translateY(-2px); }
          50% { transform: translateY(2px); }
        }
        .animate-breathe-glow { animation: breatheGlow 6s ease-in-out infinite; }
        .animate-gentle-float { animation: gentleFloat 6s ease-in-out infinite; }
        .animate-particle-drift { animation: particleDrift linear infinite; }
        .animate-glass-sweep { animation: glassSweep 7s ease-in-out infinite; }
        .animate-code-scroll-up { animation: codeScrollUp 18s linear infinite; }
        .animate-spin-fan { animation: spinFan 4s linear infinite; }
        .animate-act-blink { animation: actBlink 2.5s ease-in-out infinite; }
        .animate-cable-flow { animation: cableFlow 2s linear infinite; }
        .animate-key-ripple { animation: keyRipple 3.5s ease-in-out infinite; }
        .animate-scroll-wheel { animation: scrollWheel 1.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
