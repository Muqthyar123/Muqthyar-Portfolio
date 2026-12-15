import { Link } from "react-router-dom";
import { ArrowLeft, Download, Mail, Phone, Printer } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";

export default function Resume() {
  const { isLight } = useTheme();

  return (
    <main
      className={`min-h-screen py-16 px-4 sm:px-8 transition-colors duration-500 relative ${
        isLight ? "bg-[#CCD6E2]/25 text-[#1E293B]" : "bg-black text-[#CBD5E1]"
      }`}
    >
      <Link
        to="/"
        className={`print:hidden absolute top-5 left-5 sm:top-7 sm:left-8 z-20 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors ${
          isLight
            ? "text-[#3898FF] hover:text-[#1E293B]"
            : "text-[#3898FF] hover:text-white"
        }`}
      >
        <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
        Back to Portfolio
      </Link>

      <div className="max-w-[820px] mx-auto pt-8">
        <div className="print:hidden flex flex-wrap justify-end gap-3 mb-5">
          <button
            type="button"
            onClick={() => window.print()}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
              isLight
                ? "border-[#334155]/30 text-[#1E293B] hover:bg-white"
                : "border-[#CBD5E1]/25 text-[#CBD5E1] hover:bg-[#1E293B]"
            }`}
          >
            <Printer className="w-4 h-4" />
            Print
          </button>

          <a
            href={PROFILE.resumePdfPath}
            download="Shaik_Meera_Muqthyar_Resume.pdf"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md ${
              isLight
                ? "bg-[#1E293B] text-white hover:bg-[#334155]"
                : "bg-[#3898FF] text-[#1E293B] hover:bg-white"
            }`}
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
        </div>

        {/* Printable HTML Resume */}
        <div className="w-full bg-white text-[#1E293B] p-6 sm:p-10 md:p-12 shadow-2xl rounded-lg font-serif leading-relaxed text-xs sm:text-sm mb-8">
          <div className="text-center border-b-2 border-[#1E293B] pb-3 mb-5">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-widest text-[#1E293B] uppercase mb-1 font-sans">
              {PROFILE.name}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-[#334155] font-sans">
              Full-Stack Developer · Software Engineer
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-sans text-[#334155] mt-2">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 font-mono font-medium text-[#1E293B] hover:text-[#3898FF]"
              >
                <Phone className="w-3 h-3" />
                <span>{PROFILE.phoneDisplay}</span>
              </a>
              <span className="hidden sm:inline">•</span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-1 hover:text-[#3898FF] font-medium"
              >
                <Mail className="w-3 h-3" />
                <span>{PROFILE.email}</span>
              </a>
              <span className="hidden sm:inline">•</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-[#3898FF] font-medium"
              >
                <FaLinkedin className="w-3.5 h-3.5 text-[#3898FF]" />
                <span>LinkedIn</span>
              </a>
              <span className="hidden sm:inline">•</span>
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

          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
              Career Objective
            </h2>
            <p className="text-[#334155] text-xs sm:text-[13px] leading-relaxed">
              My goal is to make a positive impact and grow as a professional in the field of software development by applying my technical skills and problem-solving abilities, along with my passion for gaining new knowledge, to resolve software development challenges.
            </p>
          </div>

          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
              Projects
            </h2>
            <div className="space-y-3.5">
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <h3 className="font-bold text-xs sm:text-[13px] text-[#1E293B]">
                    Venation-Aware Multi-Modal Deep Learning for Medicinal Plant Species Recognition
                  </h3>
                  <span className="font-bold text-xs text-[#1E293B] font-sans shrink-0">
                    IEEE 2nd ICEC2NT 2026 (Oral)
                  </span>
                </div>
                <p className="text-[11px] italic text-[#334155] font-sans">
                  Python, TensorFlow, OpenCV, ResNet-50, CNN, FastAPI, React
                </p>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <h3 className="font-bold text-xs sm:text-[13px] text-[#1E293B]">
                    FarmConnect — Multi-Vendor Marketplace
                  </h3>
                  <span className="font-bold text-xs text-[#1E293B] font-sans shrink-0">
                    Aug 2025 – Oct 2025
                  </span>
                </div>
                <ul className="list-disc pl-4 text-xs sm:text-[13px] text-[#334155] space-y-1 mt-1">
                  <li>Built modular Python-backed APIs supporting multiple user roles, OTP email verification, and end-to-end order tracking workflows.</li>
                </ul>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <h3 className="font-bold text-xs sm:text-[13px] text-[#1E293B]">
                    MarketFlow – Cryptocurrency ETL Pipeline
                  </h3>
                  <span className="font-bold text-xs text-[#1E293B] font-sans shrink-0">
                    Feb 2026 – Apr 2026
                  </span>
                </div>
                <ul className="list-disc pl-4 text-xs sm:text-[13px] text-[#334155] space-y-1 mt-1">
                  <li>Developed a real-time cryptocurrency ETL pipeline using Python, Kafka, Apache Airflow, Spark, PostgreSQL, MinIO, and Docker with analytics monitoring dashboards.</li>
                </ul>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                  <h3 className="font-bold text-xs sm:text-[13px] text-[#1E293B]">
                    Session Monitoring System &amp; AI Business Meeting Assistant
                  </h3>
                </div>
                <ul className="list-disc pl-4 text-xs sm:text-[13px] text-[#334155] space-y-1 mt-1">
                  <li>Built full-stack academic and meeting productivity platforms using React, FastAPI, Python, and MongoDB.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
              Internship
            </h2>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
              <h3 className="font-bold text-xs sm:text-[13px] text-[#1E293B]">
                Infosys Springboard — Data Engineering / ETL Intern
              </h3>
              <span className="font-bold text-xs text-[#1E293B] font-sans shrink-0">
                Feb 2026 – Apr 2026
              </span>
            </div>
            <ul className="list-disc pl-4 text-xs sm:text-[13px] text-[#334155] space-y-1 mt-1.5">
              <li>Automated collection, transformation, and storage of live cryptocurrency market data using Airflow, Spark, PostgreSQL, and Docker.</li>
              <li>Designed Airflow DAGs, Spark jobs, logging, alerting, and analytics dashboards.</li>
            </ul>
          </div>

          <div className="mb-5">
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
              Core Skills
            </h2>
            <ul className="list-disc pl-4 text-xs sm:text-[13px] text-[#334155] space-y-1">
              <li><strong>Programming:</strong> Java, JavaScript, TypeScript, SQL, Python, C</li>
              <li><strong>Frontend:</strong> React.js, HTML5, CSS3, Tailwind CSS</li>
              <li><strong>Backend:</strong> FastAPI, Flask, Node.js, Python</li>
              <li><strong>Database:</strong> MongoDB, MySQL, PostgreSQL, Supabase</li>
              <li><strong>Tools:</strong> Git, GitHub, Docker, Google Colab, VS Code</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs sm:text-sm font-sans font-bold uppercase tracking-widest text-[#1E293B] border-b border-[#334155] pb-1 mb-2">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 text-xs sm:text-[13px] text-[#334155]">
              <div>
                <span className="font-bold text-[#1E293B]">{PROFILE.education.institution}</span> — {PROFILE.education.degree} ({PROFILE.education.field})
              </div>
              <span className="font-bold text-[#1E293B] font-sans shrink-0">{PROFILE.education.period}</span>
            </div>
          </div>
        </div>

        {/* Original PDF Embed */}
        <div className="print:hidden rounded-xl overflow-hidden border border-[#CBD5E1]/20 shadow-xl bg-white">
          <div className="px-4 py-2.5 bg-[#1E293B] text-[#CBD5E1] text-xs font-mono flex items-center justify-between">
            <span>Embedded PDF Preview — MuqthyarResume.pdf</span>
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3898FF] hover:underline"
            >
              Open in New Tab
            </a>
          </div>
          <iframe
            src={PROFILE.resumePdfPath}
            title="Shaik Meera Muqthyar Resume PDF"
            className="w-full h-[640px]"
          />
        </div>
      </div>
    </main>
  );
}
