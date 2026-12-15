interface ParticleBackgroundProps {
  isLight: boolean;
}

export default function ParticleBackground({ isLight }: ParticleBackgroundProps) {
  return (
    <>
      {/* Breathing ambient background glow (6s cycle) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div
          className={`w-[320px] sm:w-[400px] h-[320px] sm:h-[400px] rounded-full blur-[80px] animate-breathe-glow ${
            isLight
              ? "bg-gradient-to-tr from-[#3898FF]/30 via-[#CCD6E2]/40 to-[#3898FF]/20"
              : "bg-gradient-to-tr from-[#3898FF]/25 via-[#1E293B]/60 to-[#334155]/30"
          }`}
        />
      </div>

      {/* Drifting particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-particle-drift"
            style={{
              backgroundColor: i % 4 === 0 ? "rgba(255, 161, 22, 0.45)" : "rgba(56, 152, 255, 0.45)",
              width: `${(i % 3) + 2}px`,
              height: `${(i % 3) + 2}px`,
              left: `${(i * 8.5 + 4) % 94}%`,
              bottom: "-15px",
              animationDuration: `${6 + (i % 5) * 1.8}s`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
