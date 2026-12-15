import { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { Award, BookOpen, ExternalLink, FileText, Loader2 } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { certificates, educationCertificates, internships, type CertificateItem } from "@/data/certificates";
import { publications } from "@/data/publications";
import { PROFILE } from "@/data/profile";
import ProjectCard from "@/components/ProjectCard";
import ResumeModal from "@/components/ResumeModal";
import TechVisualization from "@/three/TechVisualization";

function CertCard({ item, isLight }: { item: CertificateItem; isLight: boolean }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (!item.pdf) return;
    setOpening(true);
    window.open(item.pdf, "_blank", "noopener,noreferrer");
    setTimeout(() => setOpening(false), 500);
  };

  return (
    <div
      className={`group relative rounded-2xl border overflow-hidden transition-all duration-500 hover:-translate-y-2 backdrop-blur-md flex flex-col justify-between ${
        isLight
          ? "border-[#334155]/20 bg-white hover:border-[#3898FF]/50 shadow-md shadow-[#334155]/10 hover:shadow-xl"
          : "border-[#CBD5E1]/15 bg-[#1E293B]/65 hover:border-[#3898FF]/50 hover:shadow-2xl hover:shadow-[#3898FF]/10"
      }`}
    >
      <div className={`relative h-48 overflow-hidden ${isLight ? "bg-[#CCD6E2]/30" : "bg-[#1E293B]"}`}>
        <img
          src={item.thumbnail}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-semibold text-sm leading-snug line-clamp-2">{item.title}</p>
        </div>
      </div>

      <div className="px-5 py-4 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <span
            className={`block text-[10px] uppercase tracking-[0.2em] font-mono truncate ${
              isLight ? "text-[#334155]" : "text-[#CCD6E2]/70"
            }`}
          >
            {item.tech}
          </span>
          {item.note && (
            <span
              className={`block text-[10px] mt-1 truncate ${
                isLight ? "text-[#334155]/70" : "text-[#CCD6E2]/45"
              }`}
            >
              {item.note}
            </span>
          )}
        </div>

        {item.pdf ? (
          <button
            type="button"
            onClick={handleOpen}
            aria-label={`Open ${item.title} PDF`}
            className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200 active:scale-95 cursor-pointer ${
              isLight
                ? "bg-[#CCD6E2]/40 border-[#334155]/30 text-[#1E293B] hover:bg-[#1E293B] hover:text-white"
                : "bg-[#334155]/60 border-[#CBD5E1]/20 text-[#CBD5E1] hover:bg-[#3898FF] hover:text-[#1E293B]"
            }`}
          >
            {opening ? <Loader2 className="w-4 h-4 animate-spin" /> : <ExternalLink className="w-4 h-4" />}
          </button>
        ) : (
          <span
            className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border ${
              isLight
                ? "bg-[#CCD6E2]/25 border-[#334155]/20 text-[#334155]"
                : "bg-[#334155]/40 border-[#CBD5E1]/15 text-[#CCD6E2]/60"
            }`}
            title="Preview card"
          >
            <Award className="w-4 h-4" />
          </span>
        )}
      </div>
    </div>
  );
}

function SkillCategoryIcon({ type }: { type: "concepts" | "fullstack" | "databases" }) {
  if (type === "concepts") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    );
  }
  if (type === "fullstack") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

function SkillsAndKnowledgeSection({ isLight }: { isLight: boolean }) {
  return (
    <div className="w-full relative">
      <div className="flex items-center justify-start gap-4 mb-8">
        <div
          className={`h-px w-14 bg-gradient-to-r from-transparent ${
            isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/60"
          }`}
        />
        <span
          className={`text-[18px] font-mono uppercase tracking-[0.5em] font-bold whitespace-nowrap ${
            isLight
              ? "text-[#1E293B]"
              : "text-white drop-shadow-[0_0_16px_rgba(56,152,255,0.45)]"
          }`}
        >
          Skills &amp; Knowledge
        </span>
        <div
          className={`h-px w-14 bg-gradient-to-l from-transparent ${
            isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/60"
          }`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
        {skillCategories.map((cat, idx) => (
          <div
            key={cat.title}
            className="flex flex-col opacity-0"
            style={{
              animation: `fadeSlideUp 0.55s ease ${0.1 + idx * 0.12}s forwards`,
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span
                className={isLight ? "text-[#334155]" : "text-[#CBD5E1]/60"}
                style={{ transform: "scale(0.85)", transformOrigin: "left center" }}
              >
                <SkillCategoryIcon type={cat.iconType} />
              </span>
              <span
                className={`text-[11px] font-mono uppercase tracking-[0.28em] font-bold ${
                  isLight ? "text-[#1E293B]" : "text-[#CBD5E1]"
                }`}
              >
                {cat.title}
              </span>
            </div>

            <div
              className={`w-full h-px mb-5 ${
                isLight ? "bg-[#334155]/20" : "bg-[#CBD5E1]/15"
              }`}
            />

            <ul className="flex flex-col gap-[10px]">
              {cat.skills.map((skill) => (
                <li
                  key={skill}
                  className="group/skill flex items-center gap-2.5 cursor-default select-none"
                >
                  <span
                    className={`flex-shrink-0 w-[3px] h-[3px] rounded-full transition-all duration-300 group-hover/skill:scale-125 ${
                      isLight
                        ? "bg-[#334155]/55 group-hover/skill:bg-[#1E293B]"
                        : "bg-[#CBD5E1]/40 group-hover/skill:bg-white"
                    }`}
                  />
                  <span
                    className={`text-sm font-normal tracking-wide transition-colors duration-300 ${
                      isLight
                        ? "text-[#334155] group-hover/skill:text-[#1E293B]"
                        : "text-[#CBD5E1]/80 group-hover/skill:text-white"
                    }`}
                  >
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

type TabId = "projects" | "certificates" | "internships" | "education";

const tabs: { id: TabId; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "internships", label: "Internship Certificates" },
  { id: "education", label: "Education Certificates" },
];

export default function Showcase() {
  const { isLight } = useTheme();
  const [active, setActive] = useState<TabId>("projects");
  const [showResume, setShowResume] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const switchTab = useCallback(
    (id: TabId) => {
      if (id === active) return;
      setActive(id);
      setAnimKey((k) => k + 1);
    },
    [active]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) < 50) return;
    const order = tabs.map((t) => t.id);
    const idx = order.indexOf(active);
    if (dx < 0 && idx < order.length - 1) switchTab(order[idx + 1]);
    if (dx > 0 && idx > 0) switchTab(order[idx - 1]);
    touchStartX.current = null;
  };

  const activePillLeft =
    active === "projects"
      ? "8px"
      : active === "certificates"
        ? "calc(25% + 4px)"
        : active === "internships"
          ? "calc(50% + 0px)"
          : "calc(75% - 4px)";

  const toolsUsed = [
    { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
    { name: "GitHub", icon: "https://cdn.simpleicons.org/github/FFFFFF", invertInLight: true },
    { name: "Google Colab", icon: "https://cdn.simpleicons.org/googlecolab/F9AB00" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  ];

  return (
    <section
      className={`relative w-full min-h-[85vh] md:min-h-screen overflow-hidden px-4 sm:px-8 md:px-16 lg:px-24 py-10 md:py-16 transition-colors duration-500 ${
        isLight ? "bg-white text-[#1E293B]" : "bg-black text-[#CBD5E1]"
      }`}
    >
      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto">
        {/* Skills & Tech Stack Section */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 md:mb-24">
          <div className="lg:col-span-7 w-full">
            <SkillsAndKnowledgeSection isLight={isLight} />
          </div>

          <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
            <div className="relative scale-85 sm:scale-95 md:scale-100 origin-center lg:origin-right">
              <TechVisualization isLight={isLight} />
            </div>
          </div>
        </div>

        {/* Research & Publication Highlight */}
        <div className="w-full mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div
              className={`h-px w-12 bg-gradient-to-r from-transparent ${
                isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/50"
              }`}
            />
            <span className="text-xs font-mono uppercase tracking-[0.3em] font-semibold text-[#FFA116]">
              Research &amp; Achievements
            </span>
            <div
              className={`h-px w-12 bg-gradient-to-l from-transparent ${
                isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/50"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 gap-5">
            {publications.map((pub) => (
              <div
                key={pub.id}
                className={`rounded-2xl border p-6 sm:p-7 backdrop-blur-md transition-all duration-300 ${
                  isLight
                    ? "bg-[#CCD6E2]/20 border-[#334155]/20 shadow-sm"
                    : "bg-[#1E293B]/65 border-[#CBD5E1]/15"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#3898FF]/15 border border-[#3898FF]/40 text-[#3898FF]">
                        <BookOpen className="w-3.5 h-3.5" />
                        {pub.conference}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#FFA116]/15 border border-[#FFA116]/40 text-[#FFA116]">
                        {pub.presentationType}
                      </span>
                    </div>
                    <h3
                      className={`text-lg sm:text-xl font-bold leading-snug ${
                        isLight ? "text-[#1E293B]" : "text-white"
                      }`}
                    >
                      {pub.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLight ? "text-[#334155]" : "text-[#CCD6E2]/80"
                      }`}
                    >
                      {pub.summary}
                    </p>
                  </div>

                  {pub.repositoryUrl && (
                    <a
                      href={pub.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono font-semibold transition-all duration-200 ${
                        isLight
                          ? "border-[#1E293B] text-[#1E293B] hover:bg-[#1E293B] hover:text-white"
                          : "border-[#3898FF]/40 text-[#3898FF] hover:bg-[#3898FF] hover:text-[#1E293B]"
                      }`}
                    >
                      View Research Repo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Showcase Section Label */}
        <div className="relative flex items-center justify-center gap-4 mb-5 opacity-0 animate-[fadeSlideDown_0.8s_ease_forwards]">
          <div className="relative overflow-hidden">
            <div className={`w-10 h-px ${isLight ? "bg-[#334155]/30" : "bg-[#CBD5E1]/20"}`} />
            <div
              className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${
                isLight ? "via-[#1E293B]" : "via-[#3898FF]"
              }`}
            />
          </div>
          <span
            className={`text-[10px] uppercase tracking-[0.45em] font-mono ${
              isLight ? "text-[#334155]" : "text-[#CCD6E2]/50"
            }`}
          >
            Showcase
          </span>
          <div className="relative overflow-hidden">
            <div className={`w-10 h-px ${isLight ? "bg-[#334155]/30" : "bg-[#CBD5E1]/20"}`} />
            <div
              className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${
                isLight ? "via-[#1E293B]" : "via-[#3898FF]"
              }`}
            />
          </div>
        </div>

        {/* Heading */}
        <div className="relative overflow-hidden mb-12">
          <h2
            className={`text-center font-black tracking-tight leading-none opacity-0 animate-[headingReveal_1s_cubic-bezier(0.22,1,0.36,1)_0.15s_forwards] ${
              isLight
                ? "text-[#1E293B] drop-shadow-[0_0_20px_rgba(30,41,59,0.08)]"
                : "text-white drop-shadow-[0_0_25px_rgba(56,152,255,0.18)]"
            }`}
            style={{ fontSize: "clamp(30px,5.5vw,74px)" }}
          >
            <span
              className={`inline-block bg-gradient-to-b bg-clip-text text-transparent ${
                isLight
                  ? "from-[#1E293B] via-[#334155] to-[#3898FF]"
                  : "from-white via-[#CBD5E1] to-[#CCD6E2]/55"
              }`}
            >
              Projects &amp; Credentials
            </span>
          </h2>
        </div>

        {/* Tab Switcher — blended seamlessly with website surface color */}
        <div
          role="tablist"
          aria-label="Portfolio showcase categories"
          className={`relative flex items-center p-1.5 rounded-full border mb-14 w-full max-w-2xl opacity-0 animate-[fadeSlideUp_0.6s_ease_0.3s_forwards] ${
            isLight
              ? "border-[#334155]/15 bg-white/80 shadow-[0_8px_30px_rgba(30,41,59,0.08)]"
              : "border-white/12 bg-black/55 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          }`}
          style={{ backdropFilter: "blur(24px)" }}
        >
          <div
            className={`absolute top-1.5 bottom-1.5 rounded-full border transition-[left] duration-300 ease-out ${
              isLight
                ? "bg-[#1E293B] border-[#1E293B] shadow-sm"
                : "bg-white/15 border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
            }`}
            style={{
              width: "calc(25% - 4px)",
              left: activePillLeft,
            }}
          />
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              onClick={() => switchTab(tab.id)}
              className="relative z-10 flex-1 h-12 px-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wide transition-colors duration-200 cursor-pointer leading-tight"
            >
              <span
                className={
                  active === tab.id
                    ? "text-white font-semibold"
                    : isLight
                      ? "text-[#334155] hover:text-[#1E293B]"
                      : "text-[#CBD5E1]/70 hover:text-white"
                }
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div
          key={animKey}
          className="w-full opacity-0 animate-[contentIn_0.5s_cubic-bezier(0.22,1,0.36,1)_forwards]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {active === "projects" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((item, i) => (
                <div
                  key={item.slug}
                  className="opacity-0 h-full"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <ProjectCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}

          {active === "certificates" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {certificates.map((item, i) => (
                <div
                  key={item.title}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <CertCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}

          {active === "internships" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {internships.map((item, i) => (
                <div
                  key={item.title}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <CertCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}

          {active === "education" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {educationCertificates.map((item, i) => (
                <div
                  key={item.title}
                  className="opacity-0"
                  style={{ animation: `fadeSlideUp 0.5s ease ${i * 0.08}s forwards` }}
                >
                  <CertCard item={item} isLight={isLight} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MY RESUME SECTION */}
        <div className="w-full max-w-4xl mx-auto mt-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div
              className={`h-px w-12 bg-gradient-to-r from-transparent ${
                isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/50"
              }`}
            />
            <span
              className={`text-xs font-mono uppercase tracking-[0.3em] font-semibold ${
                isLight ? "text-[#334155]" : "text-[#3898FF]"
              }`}
            >
              My Resume
            </span>
            <div
              className={`h-px w-12 bg-gradient-to-l from-transparent ${
                isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/50"
              }`}
            />
          </div>

          <div className="relative py-4 flex flex-col md:flex-row-reverse items-center justify-center gap-8 md:gap-14">
            <Link
              to="/resume"
              title="Click to open full resume"
              className={`relative w-40 sm:w-44 h-52 sm:h-56 shrink-0 rounded-xl bg-white text-[#1E293B] p-3 border border-[#CBD5E1] overflow-hidden cursor-pointer rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 select-none text-[5.5px] leading-[1.35] font-serif block ${
                isLight
                  ? "shadow-[0_18px_40px_rgba(30,41,59,0.16)]"
                  : "shadow-[0_0_35px_rgba(56,152,255,0.28)]"
              }`}
            >
              <div className="text-center border-b border-[#1E293B] pb-1 mb-1.5">
                <div className="font-bold text-[6.5px] tracking-wider uppercase font-sans">
                  SHAIK MEERA MUQTHYAR
                </div>
                <div className="text-[4.6px] text-[#334155] font-sans">
                  {PROFILE.email} | {PROFILE.phoneDisplay}
                </div>
              </div>
              <div className="font-bold text-[5.5px] uppercase border-b border-[#334155]/40 mb-0.5 font-sans">
                Career Objective
              </div>
              <p className="text-[#334155] mb-1.5 line-clamp-3">
                Computer Science Engineering student passionate about Full-Stack Development, scalable applications, and real-world problem solving.
              </p>
              <div className="font-bold text-[5.5px] uppercase border-b border-[#334155]/40 mb-0.5 font-sans">
                Internship
              </div>
              <p className="font-bold text-[#1E293B]">Infosys Springboard</p>
              <p className="text-[#334155] mb-1.5">Feb 2026 – Apr 2026 · Crypto ETL</p>
              <div className="font-bold text-[5.5px] uppercase border-b border-[#334155]/40 mb-0.5 font-sans">
                Projects
              </div>
              <p className="text-[#334155]">Venation AI · FarmConnect · MarketFlow ETL</p>
              <div className="font-bold text-[5.5px] uppercase border-b border-[#334155]/40 mt-1.5 mb-0.5 font-sans">
                Education
              </div>
              <p className="text-[#334155]">B.Tech CSE — NEC · 2023–2027</p>
            </Link>

            <div className="text-center md:text-left">
              <h3
                className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                  isLight ? "text-[#1E293B]" : "text-white"
                }`}
              >
                My Resume
              </h3>
              <p
                className={`text-xs sm:text-sm mt-2 mb-6 max-w-md mx-auto md:mx-0 leading-relaxed ${
                  isLight ? "text-[#334155]" : "text-[#CCD6E2]/70"
                }`}
              >
                View my academic background, Infosys Springboard internship experience, technical expertise, and projects.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link
                  to="/resume"
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs uppercase font-bold tracking-wider transition-all duration-200 cursor-pointer active:scale-95 shadow-md ${
                    isLight
                      ? "bg-[#1E293B] text-white hover:bg-[#334155]"
                      : "bg-[#3898FF] text-[#1E293B] hover:bg-white"
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  Open
                </Link>
                <a
                  href={PROFILE.resumePdfPath}
                  download="Shaik_Meera_Muqthyar_Resume.pdf"
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full border text-xs uppercase font-bold tracking-wider transition-all duration-200 cursor-pointer active:scale-95 ${
                    isLight
                      ? "border-[#334155]/30 text-[#1E293B] hover:bg-[#CCD6E2]/40"
                      : "border-[#CBD5E1]/25 text-[#CBD5E1] hover:bg-[#1E293B]"
                  }`}
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        <ResumeModal isOpen={showResume} onClose={() => setShowResume(false)} />

        {/* TOOLS USED MARQUEE */}
        <div className="w-full mt-16 md:mt-24">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div
              className={`h-px w-14 bg-gradient-to-r from-transparent ${
                isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/60"
              }`}
            />
            <span
              className={`text-[18px] uppercase tracking-[0.5em] font-mono whitespace-nowrap font-bold ${
                isLight
                  ? "text-[#1E293B]"
                  : "text-white drop-shadow-[0_0_16px_rgba(56,152,255,0.45)]"
              }`}
            >
              Tools Used
            </span>
            <div
              className={`h-px w-14 bg-gradient-to-l from-transparent ${
                isLight ? "to-[#334155]/60" : "to-[#CBD5E1]/60"
              }`}
            />
          </div>

          <div className="relative w-full overflow-hidden py-4">
            <div
              className={`absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r to-transparent pointer-events-none ${
                isLight ? "from-white" : "from-black"
              }`}
            />
            <div
              className={`absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l to-transparent pointer-events-none ${
                isLight ? "from-white" : "from-black"
              }`}
            />

            <div className="flex items-center gap-12 animate-[toolsMarquee_18s_linear_infinite] whitespace-nowrap w-max">
              {[...Array(4)].map((_, setIdx) => (
                <div key={setIdx} className="flex items-center gap-12">
                  {toolsUsed.map((tool) => (
                    <div
                      key={`${setIdx}-${tool.name}`}
                      className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${
                        isLight
                          ? "bg-[#CCD6E2]/30 border-[#334155]/20 hover:bg-[#CCD6E2]/55"
                          : "bg-[#1E293B]/65 border-[#CBD5E1]/10 hover:bg-[#334155]/75"
                      }`}
                    >
                      <img
                        src={tool.icon}
                        alt={tool.name}
                        className="w-6 h-6 object-contain group-hover:scale-110 transition-transform duration-300"
                        style={{
                          filter: isLight && tool.invertInLight ? "invert(1)" : "none",
                        }}
                      />
                      <span
                        className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${
                          isLight
                            ? "text-[#334155] group-hover:text-[#1E293B]"
                            : "text-[#CBD5E1]/75 group-hover:text-white"
                        }`}
                      >
                        {tool.name}
                      </span>
                    </div>
                  ))}

                  {/* Antigravity */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${
                      isLight
                        ? "bg-[#CCD6E2]/30 border-[#334155]/20 hover:bg-[#CCD6E2]/55"
                        : "bg-[#1E293B]/65 border-[#CBD5E1]/10 hover:bg-[#334155]/75"
                    }`}
                  >
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 100 100" fill="none">
                      <defs>
                        <linearGradient id={`agGrad-${setIdx}`} x1="50" y1="10" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#FF4500" />
                          <stop offset="30%" stopColor="#FF8C00" />
                          <stop offset="60%" stopColor="#4FC3F7" />
                          <stop offset="100%" stopColor="#1565C0" />
                        </linearGradient>
                      </defs>
                      <path d="M10 90 Q18 45 50 15" stroke={`url(#agGrad-${setIdx})`} strokeWidth="11" strokeLinecap="round" fill="none" />
                      <path d="M50 15 Q82 45 90 90" stroke={`url(#agGrad-${setIdx})`} strokeWidth="11" strokeLinecap="round" fill="none" />
                    </svg>
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${
                        isLight ? "text-[#334155] group-hover:text-[#1E293B]" : "text-[#CBD5E1]/75 group-hover:text-white"
                      }`}
                    >
                      Antigravity
                    </span>
                  </div>

                  {/* Codex */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${
                      isLight
                        ? "bg-[#CCD6E2]/30 border-[#334155]/20 hover:bg-[#CCD6E2]/55"
                        : "bg-[#1E293B]/65 border-[#CBD5E1]/10 hover:bg-[#334155]/75"
                    }`}
                  >
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none">
                      <rect x="2" y="2" width="20" height="20" rx="5" stroke="#3898FF" strokeWidth="1.8" />
                      <path d="M8 9l3 3-3 3M13 15h3" stroke={isLight ? "#1E293B" : "#CBD5E1"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${
                        isLight ? "text-[#334155] group-hover:text-[#1E293B]" : "text-[#CBD5E1]/75 group-hover:text-white"
                      }`}
                    >
                      Codex
                    </span>
                  </div>

                  {/* Qoder */}
                  <div
                    className={`group flex items-center gap-3 px-5 py-3 rounded-2xl border transition-all duration-300 cursor-default ${
                      isLight
                        ? "bg-[#CCD6E2]/30 border-[#334155]/20 hover:bg-[#CCD6E2]/55"
                        : "bg-[#1E293B]/65 border-[#CBD5E1]/10 hover:bg-[#334155]/75"
                    }`}
                  >
                    <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 100 100">
                      <rect width="100" height="100" rx="18" fill="#000" />
                      <path
                        d="M55 20 C30 20 18 36 18 55 C18 74 30 82 50 82 C58 82 65 79 70 74 L70 80 L82 80 L82 42 L70 42 L70 48 C65 38 58 34 55 20Z"
                        fill="white"
                      />
                      <path
                        d="M70 48 C68 44 63 38 55 36 C46 34 38 40 36 50 C34 60 40 70 50 72 C60 74 68 68 70 60 Z"
                        fill="#22C55E"
                      />
                    </svg>
                    <span
                      className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-300 ${
                        isLight ? "text-[#334155] group-hover:text-[#1E293B]" : "text-[#CBD5E1]/75 group-hover:text-white"
                      }`}
                    >
                      Qoder
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes contentIn {
          from { opacity: 0; transform: translateY(32px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes headingReveal {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes lineMove {
          from { transform: translateX(-100%); }
          to   { transform: translateX(100%); }
        }
        @keyframes toolsMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
      `}</style>
    </section>
  );
}
