import { useState } from "react";

export default function Keyboard() {
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  const keyClass = (id: string) =>
    `rounded-[3px] border text-[8px] font-mono flex items-center justify-center shadow transition-all duration-150 cursor-pointer select-none ${
      pressedKey === id
        ? "bg-[#3898FF]/40 border-[#3898FF] text-white scale-95 shadow-[0_0_12px_rgba(56,152,255,0.8)]"
        : "bg-gradient-to-b from-[#334155] to-[#1E293B] border-[#334155] text-[#CBD5E1] hover:border-[#3898FF]/70 animate-key-ripple"
    }`;

  return (
    <div className="relative bg-[#1E293B]/95 border border-[#334155] rounded-xl p-1.5 sm:p-2 shadow-[0_10px_25px_rgba(0,0,0,0.7)] flex flex-col gap-1 backdrop-blur-md">
      {/* Row 1: Function row */}
      <div className="flex gap-0.5 sm:gap-1 justify-center items-center">
        <div
          onClick={() => setPressedKey("Esc")}
          className="w-4 sm:w-5 h-4 sm:h-5 rounded-[3px] bg-slate-950 border border-[#334155] text-[7px] font-mono text-[#3898FF] flex items-center justify-center shadow cursor-pointer"
        >
          Esc
        </div>
        <div className="w-1" />
        {["F1", "F2", "F3", "F4"].map((key, i) => (
          <div
            key={key}
            onClick={() => setPressedKey(key)}
            className={`w-4 sm:w-5 h-4 sm:h-5 !text-[7px] ${keyClass(key)}`}
            style={{ animationDelay: `${i * 90}ms` }}
          >
            {key}
          </div>
        ))}
        <div className="w-1" />
        {["F5", "F6", "F7", "F8"].map((key, i) => (
          <div
            key={key}
            onClick={() => setPressedKey(key)}
            className={`w-4 sm:w-5 h-4 sm:h-5 !text-[7px] ${keyClass(key)}`}
            style={{ animationDelay: `${(i + 4) * 90}ms` }}
          >
            {key}
          </div>
        ))}
        <div className="w-1" />
        {["F9", "F10", "F11", "F12"].map((key, i) => (
          <div
            key={key}
            onClick={() => setPressedKey(key)}
            className={`w-4 sm:w-5 h-4 sm:h-5 !text-[7px] ${keyClass(key)}`}
            style={{ animationDelay: `${(i + 8) * 90}ms` }}
          >
            {key}
          </div>
        ))}
        <div className="w-1" />
        <div
          onClick={() => setPressedKey("Del")}
          className="w-5 sm:w-6 h-4 sm:h-5 rounded-[3px] bg-[#FFA116]/15 border border-[#FFA116]/50 text-[7px] font-mono text-[#FFA116] flex items-center justify-center shadow cursor-pointer"
        >
          Del
        </div>
      </div>

      {/* Row 2: Number row */}
      <div className="flex gap-0.5 sm:gap-1 justify-center items-center">
        {["~", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="].map((key, i) => (
          <div
            key={key}
            onClick={() => setPressedKey(key)}
            className={`w-4 sm:w-5 h-4 sm:h-5 ${keyClass(key)}`}
            style={{ animationDelay: `${(i + 12) * 80}ms` }}
          >
            {key}
          </div>
        ))}
        <div className="w-7 sm:w-9 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Bksp
        </div>
      </div>

      {/* Row 3: QWERTY row */}
      <div className="flex gap-0.5 sm:gap-1 justify-center items-center">
        <div className="w-6 sm:w-8 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Tab
        </div>
        {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"].map((key, i) => (
          <div
            key={key}
            onClick={() => setPressedKey(key)}
            className={`w-4 sm:w-5 h-4 sm:h-5 ${keyClass(key)}`}
            style={{ animationDelay: `${(i + 25) * 80}ms` }}
          >
            {key}
          </div>
        ))}
      </div>

      {/* Row 4: ASDF row */}
      <div className="flex gap-0.5 sm:gap-1 justify-center items-center">
        <div className="w-7 sm:w-9 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Caps
        </div>
        {["A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'"].map((key, i) => (
          <div
            key={key}
            onClick={() => setPressedKey(key)}
            className={`w-4 sm:w-5 h-4 sm:h-5 ${keyClass(key)}`}
            style={{ animationDelay: `${(i + 38) * 80}ms` }}
          >
            {key}
          </div>
        ))}
        <div
          onClick={() => setPressedKey("Enter")}
          className="w-8 sm:w-11 h-4 sm:h-5 rounded-[3px] bg-[#3898FF]/20 border border-[#3898FF]/50 text-[7px] font-mono text-[#3898FF] flex items-center justify-center shadow cursor-pointer"
        >
          Enter
        </div>
      </div>

      {/* Row 5: Shift row */}
      <div className="flex gap-0.5 sm:gap-1 justify-center items-center">
        <div className="w-9 sm:w-12 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Shift
        </div>
        {["Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"].map((key, i) => (
          <div
            key={key}
            onClick={() => setPressedKey(key)}
            className={`w-4 sm:w-5 h-4 sm:h-5 ${keyClass(key)}`}
            style={{ animationDelay: `${(i + 49) * 80}ms` }}
          >
            {key}
          </div>
        ))}
        <div className="w-7 sm:w-9 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Shift
        </div>
        <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          ↑
        </div>
      </div>

      {/* Row 6: Bottom row */}
      <div className="flex gap-0.5 sm:gap-1 justify-center items-center">
        <div className="w-5 sm:w-6 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Ctrl
        </div>
        <div className="w-5 sm:w-6 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Win
        </div>
        <div className="w-5 sm:w-6 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Alt
        </div>
        <div
          onClick={() => setPressedKey("Space")}
          className="w-24 sm:w-32 h-4 sm:h-5 rounded-[3px] bg-gradient-to-b from-[#334155] to-[#1E293B] border border-[#334155] flex items-center justify-center shadow animate-key-ripple cursor-pointer"
          style={{ animationDelay: "2400ms" }}
        >
          <div className="w-14 h-1 bg-[#3898FF]/60 rounded-full shadow-[0_0_6px_#3898FF]" />
        </div>
        <div className="w-5 sm:w-6 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Alt
        </div>
        <div className="w-5 sm:w-6 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Fn
        </div>
        <div className="w-5 sm:w-6 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          Ctrl
        </div>
        <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          ←
        </div>
        <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          ↓
        </div>
        <div className="w-4 sm:w-5 h-4 sm:h-5 rounded-[3px] bg-[#334155] border border-[#334155] text-[7px] font-mono text-[#CCD6E2] flex items-center justify-center shadow">
          →
        </div>
      </div>
    </div>
  );
}
