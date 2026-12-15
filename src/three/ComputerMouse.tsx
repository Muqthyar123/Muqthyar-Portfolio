export default function ComputerMouse() {
  return (
    <div className="relative w-10 sm:w-12 h-16 sm:h-18 rounded-t-full rounded-b-2xl bg-gradient-to-b from-[#334155] via-[#1E293B] to-slate-950 border border-[#334155] shadow-[0_4px_20px_rgba(56,152,255,0.35)] flex flex-col items-center pt-2 overflow-hidden shrink-0">
      {/* Split line gap */}
      <div className="w-full flex justify-between px-2">
        <div className="w-[45%] h-5 border-b border-[#334155]" />
        <div className="w-[45%] h-5 border-b border-[#334155]" />
      </div>

      {/* Animated scroll wheel */}
      <div className="absolute top-2 w-2 h-4 rounded-full bg-slate-950 border border-[#3898FF]/70 flex flex-col items-center justify-center shadow-[0_0_8px_#3898FF]">
        <div className="w-1 h-1.5 bg-[#3898FF] rounded-full animate-scroll-wheel" />
      </div>

      {/* Bottom glow accent */}
      <div className="mt-auto w-full h-1 bg-[#3898FF]/85 shadow-[0_0_8px_#3898FF]" />
    </div>
  );
}
