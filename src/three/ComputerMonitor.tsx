import ScreenContent from "./ScreenContent";

export default function ComputerMonitor() {
  return (
    <div className="relative flex flex-col items-center w-full max-w-[420px]">
      {/* Breathing monitor backlight glow */}
      <div className="absolute -inset-4 bg-[#3898FF]/15 rounded-3xl blur-2xl animate-breathe-glow pointer-events-none" />

      {/* Dual-bezel monitor frame */}
      <div className="relative w-full h-64 sm:h-72 bg-gradient-to-b from-[#334155] to-[#1E293B] border-2 border-[#334155] rounded-2xl p-2 sm:p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col group backdrop-blur-md">
        <ScreenContent />
      </div>

      {/* Monitor stand (neck + oval base) */}
      <div className="w-12 h-8 bg-gradient-to-b from-[#334155] via-[#1E293B] to-slate-950 border-x border-[#CBD5E1]/20 shadow-inner shrink-0" />
      <div className="w-40 sm:w-48 h-3.5 rounded-[100%] bg-gradient-to-r from-[#1E293B] via-[#334155] to-[#1E293B] border border-[#334155] shadow-[0_4px_15px_rgba(0,0,0,0.7)] flex items-center justify-center relative">
        <div className="w-12 h-0.5 bg-[#3898FF]/70 rounded-full shadow-[0_0_6px_#3898FF]" />
      </div>
    </div>
  );
}
