import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";

export default function Footer() {
  const { isLight } = useTheme();

  return (
    <footer
      className={`relative z-10 mt-24 border-t pt-12 pb-8 ${
        isLight ? "border-[#334155]/15" : "border-[#CBD5E1]/10"
      }`}
    >
      <div className="relative flex flex-col items-center gap-4">
        <p
          className={`text-center text-sm tracking-[0.22em] ${
            isLight ? "text-[#334155]" : "text-[#CCD6E2]/55"
          }`}
        >
          Created by{" "}
          <span
            className={`relative inline-block font-semibold ${
              isLight ? "text-[#1E293B]" : "text-[#CBD5E1]"
            }`}
          >
            {PROFILE.shortName}
            <span className="absolute left-1/2 -translate-x-1/2 -bottom-2">
              <div
                className={`h-px w-24 bg-gradient-to-r from-transparent to-transparent ${
                  isLight ? "via-[#3898FF]" : "via-[#3898FF]/60"
                }`}
              />
            </span>
          </span>
        </p>
      </div>
    </footer>
  );
}
