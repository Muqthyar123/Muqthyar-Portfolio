import { Code } from "lucide-react";

const codeLines = [
  { line: 1, text: <span className="text-[#CCD6E2]/55 italic">// Full-Stack &amp; AI Systems Service</span> },
  { line: 2, text: <span><span className="text-[#3898FF] font-bold">package</span> <span className="text-[#CBD5E1]">com.muqthyar.portfolio</span>;</span> },
  { line: 3, text: <span className="text-[#CCD6E2]/55 italic">// Core application configuration</span> },
  { line: 4, text: <span><span className="text-[#3898FF] font-bold">import</span> <span className="text-[#CBD5E1]">dev.muqthyar.api.FullStackRouter</span>;</span> },
  { line: 5, text: <span><span className="text-[#3898FF] font-bold">import</span> <span className="text-[#CBD5E1]">dev.muqthyar.ml.VenationEngine</span>;</span> },
  { line: 6, text: <span><span className="text-[#FFA116]">@Application</span></span> },
  { line: 7, text: <span><span className="text-[#FFA116]">@RestController</span></span> },
  { line: 8, text: <span><span className="text-[#FFA116]">@RequestMapping</span>(<span className="text-[#3898FF]">"/api/v1/developer"</span>)</span> },
  { line: 9, text: <span><span className="text-[#3898FF] font-bold">public class</span> <span className="text-[#CBD5E1] font-bold">PortfolioApp</span> &#123;</span> },
  { line: 10, indent: "pl-4", text: <span><span className="text-[#3898FF] font-bold">private final</span> <span className="text-[#CCD6E2]">String</span> dev = <span className="text-[#FFA116]">"Shaik Meera Muqthyar"</span>;</span> },
  { line: 11, indent: "pl-4", text: <span><span className="text-[#3898FF] font-bold">private final</span> <span className="text-[#CCD6E2]">String</span> role = <span className="text-[#FFA116]">"Full-Stack Developer"</span>;</span> },
  { line: 12, indent: "pl-4", text: <span><span className="text-[#FFA116]">@GetMapping</span>(<span className="text-[#3898FF]">"/status"</span>)</span> },
  { line: 13, indent: "pl-4", text: <span><span className="text-[#3898FF] font-bold">public</span> <span className="text-[#CBD5E1]">Response</span> <span className="text-[#3898FF] font-semibold">getMetrics</span>() &#123;</span> },
  { line: 14, indent: "pl-8", text: <span><span className="text-[#3898FF] font-bold">return</span> <span className="text-[#CBD5E1]">Response</span>.ok(<span className="text-[#FFA116]">"Systems Online · Ready"</span>);</span> },
  { line: 15, indent: "pl-4", text: <span>&#125;</span> },
  { line: 16, indent: "pl-4", text: <span><span className="text-[#FFA116]">@PostMapping</span>(<span className="text-[#3898FF]">"/pipeline"</span>)</span> },
  { line: 17, indent: "pl-4", text: <span><span className="text-[#3898FF] font-bold">public</span> <span className="text-[#CBD5E1]">String</span> <span className="text-[#3898FF] font-semibold">runPipeline</span>() &#123;</span> },
  { line: 18, indent: "pl-8", text: <span><span className="text-[#3898FF] font-bold">return</span> <span className="text-[#FFA116]">"Build PASSED · Scalable &amp; Clean"</span>;</span> },
  { line: 19, indent: "pl-4", text: <span>&#125;</span> },
  { line: 20, indent: "pl-4", text: <span><span className="text-[#3898FF] font-bold">public static void</span> <span className="text-[#CBD5E1] font-semibold">main</span>(<span className="text-[#CCD6E2]">String</span>[] args) &#123;</span> },
  { line: 21, indent: "pl-8", text: <span><span className="text-[#CBD5E1]">FullStackRouter</span>.boot(<span className="text-[#CBD5E1]">PortfolioApp</span>.class, args);</span> },
  { line: 22, indent: "pl-4", text: <span>&#125;</span> },
  { line: 23, text: <span>&#125;</span> },
];

const infiniteCode = [...codeLines, ...codeLines];

export default function ScreenContent() {
  return (
    <div className="relative flex-1 bg-[#0b1120] rounded-xl border border-[#3898FF]/30 overflow-hidden flex flex-col justify-between shadow-inner">
      {/* Glass reflection light sweep */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        <div className="w-[150%] h-[200%] bg-gradient-to-r from-transparent via-white/10 to-transparent transform -rotate-45 animate-glass-sweep" />
      </div>

      {/* Monitor top header bar */}
      <div className="relative z-20 flex items-center justify-between px-3 py-1.5 bg-[#1E293B]/95 border-b border-[#334155] shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFA116]/90 shadow-[0_0_5px_#FFA116]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3898FF]/90 shadow-[0_0_5px_#3898FF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]/80 shadow-[0_0_5px_#CBD5E1]" />
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded bg-[#3898FF]/20 text-[#CBD5E1] border border-[#3898FF]/40 text-[10px] font-mono font-bold shadow-[0_0_10px_rgba(56,152,255,0.2)]">
            <Code className="w-3 h-3 text-[#3898FF] animate-pulse" /> PortfolioApp.java
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#3898FF] animate-pulse" />
          <span className="text-[9px] font-mono text-[#CBD5E1] font-semibold hidden sm:inline">RUNNING</span>
        </div>
      </div>

      {/* Continuous upward scrolling code */}
      <div className="relative z-10 flex-1 p-3 overflow-hidden font-mono text-[10px] sm:text-xs leading-relaxed text-[#CBD5E1] flex flex-col justify-between">
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#0b1120] to-transparent z-20 pointer-events-none" />
        <div className="absolute bottom-6 left-0 right-0 h-4 bg-gradient-to-t from-[#0b1120] to-transparent z-20 pointer-events-none" />

        <div className="relative overflow-hidden flex-1">
          <div className="animate-code-scroll-up space-y-1.5 pt-1">
            {infiniteCode.map((item, idx) => (
              <div key={idx} className={`flex items-center gap-3 ${item.indent || ""}`}>
                <span className="text-[#CCD6E2]/35 select-none text-[9px] w-5 text-right shrink-0">
                  {item.line}
                </span>
                <div className="whitespace-nowrap">{item.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-1.5 border-t border-[#334155]/80 flex items-center justify-between text-[9px] text-[#CCD6E2]/70 relative z-20 bg-[#0b1120]/90 shrink-0">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3898FF]" /> UTF-8 · Java / Python / React
          </span>
          <span className="text-[#3898FF] font-semibold">Live Execution</span>
        </div>
      </div>

      <div className="h-4 bg-[#1E293B] border-t border-[#334155] flex items-center justify-center">
        <span className="text-[8px] font-mono tracking-[0.25em] text-[#CCD6E2]/55 uppercase font-semibold">
          Dev Workstation
        </span>
      </div>
    </div>
  );
}
