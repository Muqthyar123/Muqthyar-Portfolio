export default function ComputerTower() {
  return (
    <div className="relative w-32 sm:w-40 h-64 sm:h-72 bg-gradient-to-br from-[#334155] via-[#1E293B] to-slate-950 border border-[#334155] rounded-xl p-2.5 sm:p-3 shadow-[0_20px_40px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-hidden shrink-0">
      {/* Brushed metal texture overlay */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:8px_8px] pointer-events-none" />

      {/* Vented top grid */}
      <div className="relative z-10 w-full flex flex-col gap-1 py-1">
        {[...Array(5)].map((_, idx) => (
          <div
            key={idx}
            className="w-full h-1 bg-[#1E293B] rounded-full border-t border-[#334155] shadow-inner"
          />
        ))}
      </div>

      {/* 6-blade spinning cooling fan assembly */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-slate-950 border-2 border-[#3898FF]/45 p-1 flex items-center justify-center shadow-[0_0_20px_rgba(56,152,255,0.25)]">
          <div className="absolute inset-0 rounded-full bg-[#3898FF]/10 blur-sm" />

          <svg className="w-full h-full text-[#3898FF] animate-spin-fan" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="12" fill="currentColor" className="text-[#1E293B]" />
            <circle cx="50" cy="50" r="8" fill="currentColor" className="text-[#3898FF]" />
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <path
                key={i}
                d="M50 50 Q65 25 55 10 Q40 20 50 50 Z"
                fill="currentColor"
                className="opacity-75"
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Front panel: LEDs & brand plate */}
      <div className="relative z-10 w-full flex flex-col gap-2 pt-2 border-t border-[#334155]">
        <div className="flex items-center justify-around px-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#3898FF] shadow-[0_0_8px_#3898FF]" />
            <span className="text-[8px] font-mono text-[#CBD5E1] font-bold">PWR</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FFA116] animate-act-blink shadow-[0_0_8px_#FFA116]" />
            <span className="text-[8px] font-mono text-[#CBD5E1] font-bold">ACT</span>
          </div>
        </div>

        <div className="w-full py-1 bg-slate-950 rounded-md border border-[#334155] flex items-center justify-center shadow-inner">
          <span className="text-[9px] font-mono font-extrabold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-[#3898FF] to-[#CBD5E1] uppercase">
            CPU
          </span>
        </div>
      </div>
    </div>
  );
}
