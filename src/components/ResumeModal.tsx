import { motion } from "framer-motion";
import { X, Download, FileText, Mail, Phone, Printer } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { isLight } = useTheme();
  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 backdrop-blur-md overflow-hidden ${
        isLight ? "bg-black/45" : "bg-black/85"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`relative w-full max-w-4xl h-[92vh] max-h-[900px] border rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col ${
          isLight ? "bg-white border-[#334155]/20" : "bg-[#1E293B] border-[#CBD5E1]/15"
        }`}
      >
        {/* Header Bar */}
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-3.5 border-b backdrop-blur-xl shrink-0 ${
            isLight ? "border-[#334155]/15 bg-[#CCD6E2]/25" : "border-[#CBD5E1]/10 bg-black/60"
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className={`p-2 rounded-lg ${
                isLight ? "bg-[#334155]/15 text-[#1E293B]" : "bg-[#3898FF]/15 text-[#3898FF]"
              }`}
            >
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h2
                className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${
                  isLight ? "text-[#1E293B]" : "text-white"
                }`}
              >
                Resume Preview
              </h2>
              <p
                className={`text-[10px] hidden sm:block ${
                  isLight ? "text-[#334155]" : "text-[#CCD6E2]/65"
                }`}
              >
                {PROFILE.name} — Full-Stack Developer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs tracking-wider uppercase border transition-all cursor-pointer ${
                isLight
                  ? "border-[#334155]/30 text-[#1E293B] hover:bg-[#CCD6E2]/40"
                  : "border-[#CBD5E1]/20 text-[#CBD5E1] hover:bg-[#334155]"
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>

            <a
              href={PROFILE.resumePdfPath}
              download="Shaik_Meera_Muqthyar_Resume.pdf"
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold text-[11px] sm:text-xs tracking-wider uppercase active:scale-95 transition-all duration-200 shadow-md cursor-pointer ${
                isLight
                  ? "bg-[#1E293B] text-white hover:bg-[#334155]"
                  : "bg-[#3898FF] text-[#1E293B] hover:bg-white"
              }`}
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Download PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className={`p-1.5 sm:p-2 rounded-xl transition-colors cursor-pointer ${
                isLight
                  ? "bg-[#CCD6E2]/45 hover:bg-[#CCD6E2]/70 text-[#1E293B]"
                  : "bg-[#334155]/60 hover:bg-[#334155] text-white"
              }`}
              aria-label="Close"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document */}
        <div
          className={`flex-1 overflow-y-auto p-3 sm:p-6 md:p-8 flex justify-center items-start ${
            isLight ? "bg-[#CCD6E2]/30" : "bg-black/80"
          }`}
        >
          <div className="w-full max-w-[760px] bg-white text-[#1E293B] p-5 sm:p-8 md:p-11 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-md sm:rounded-lg font-serif leading-relaxed text-xs sm:text-sm my-auto">
            <div className="text-center border-b-2 border-[#1E293B] pb-3 mb-5">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-widest text-[#1E293B] uppercase mb-1 font-sans">
                {PROFILE.name}
              </h1>
              <h2 className="text-sm sm:text-base font-semibold text-[#334155] font-sans mb-3">
                Full-Stack Developer
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-sans text-[#334155]">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-mono font-medium text-[#1E293B] hover:text-[#3898FF]"
                >
                  <Phone className="w-3 h-3" />
                  <span>{PROFILE.phoneDisplay}</span>
                </a>
                <span>•</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-1 hover:text-[#3898FF] font-medium"
                >
                  <Mail className="w-3 h-3" />
                  <span>{PROFILE.email}</span>
                </a>
                <span>•</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#3898FF] font-medium"
                >
                  <FaLinkedin className="w-3.5 h-3.5 text-[#3898FF]" />
                  <span>LinkedIn</span>
                </a>
                <span>•</span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#3898FF] font-medium"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-xs font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
                Career Objective
              </h3>
              <p className="text-[#334155] text-xs sm:text-[13px] leading-relaxed">
                My goal is to make a positive impact and grow as a professional in the field of software development by applying my technical skills and problem-solving abilities, along with my passion for gaining new knowledge, to resolve software development challenges.
              </p>
            </div>

            <div className="mb-4">
              <h3 className="text-xs font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
                Internship Experience
              </h3>
              <div className="flex justify-between items-baseline text-xs font-bold text-[#1E293B]">
                <span>Infosys Springboard — Data Engineering / ETL Intern</span>
                <span className="font-sans">Feb 2026 – Apr 2026</span>
              </div>
              <ul className="list-disc pl-4 text-xs sm:text-[13px] text-[#334155] space-y-1 mt-1">
                <li>Built a real-time cryptocurrency ETL platform using Apache Airflow, Spark, PostgreSQL, and Docker.</li>
                <li>Designed Airflow DAGs and Spark jobs for automated extraction, transformation, and storage.</li>
                <li>Implemented analytics dashboards, logging, and alerting containerized with Docker.</li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-xs font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
                Education
              </h3>
              <div className="flex justify-between items-baseline text-xs sm:text-[13px] text-[#334155]">
                <span>
                  <strong className="text-[#1E293B]">{PROFILE.education.institution}</strong> — {PROFILE.education.degree} ({PROFILE.education.field})
                </span>
                <span className="font-bold font-sans text-[#1E293B]">{PROFILE.education.period}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
