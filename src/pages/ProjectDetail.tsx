import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
import { projects } from "@/data/projects";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { isLight } = useTheme();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main
        className={`min-h-screen flex flex-col items-center justify-center px-6 ${
          isLight ? "bg-white text-[#1E293B]" : "bg-black text-[#CBD5E1]"
        }`}
      >
        <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3898FF] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  return (
    <main
      className={`min-h-screen transition-colors duration-500 ${
        isLight ? "bg-white text-[#1E293B]" : "bg-black text-[#CBD5E1]"
      }`}
    >
      {/* Hero Banner */}
      <section
        className={`relative overflow-hidden border-b px-6 sm:px-10 md:px-16 py-14 md:py-20 transition-colors duration-500 ${
          isLight
            ? "bg-[#CCD6E2]/20 text-[#1E293B] border-[#334155]/15"
            : "bg-[#0b1120] text-[#CBD5E1] border-[#CBD5E1]/10"
        }`}
      >
        <Link
          to="/"
          className={`absolute top-5 left-5 sm:top-7 sm:left-8 z-20 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors ${
            isLight
              ? "text-[#3898FF] hover:text-[#1E293B]"
              : "text-[#3898FF] hover:text-white"
          }`}
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          Back to Portfolio
        </Link>

        <div className="max-w-5xl mx-auto relative z-10 pt-8 sm:pt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] mb-3 text-[#3898FF]">
              {project.subtitle}
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
              {project.title}{" "}
              <span className="text-[#3898FF]">{project.highlight}</span>
            </h1>
            <p
              className={`text-base sm:text-lg max-w-3xl leading-relaxed mb-8 ${
                isLight ? "text-[#334155]" : "text-[#CCD6E2]/80"
              }`}
            >
              {project.tagline}
            </p>

            <div className="flex flex-wrap gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg hover:-translate-y-0.5 ${
                    isLight
                      ? "bg-[#1E293B] text-white hover:bg-[#334155]"
                      : "bg-[#3898FF] text-[#1E293B] hover:bg-white"
                  }`}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                    isLight
                      ? "border-[#334155]/30 text-[#1E293B] hover:bg-[#1E293B] hover:text-white"
                      : "border-[#CBD5E1]/25 text-[#CBD5E1] hover:bg-white hover:text-[#1E293B]"
                  }`}
                >
                  <FaGithub className="w-4 h-4" />
                  GitHub Repository
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Preview Image */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-12 md:py-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`rounded-2xl overflow-hidden border shadow-2xl ${
            isLight ? "border-[#334155]/20 bg-[#CCD6E2]/20" : "border-white/12 bg-[#0a0b0e]"
          }`}
        >
          <img
            src={project.thumbnail}
            alt={`${project.title} ${project.highlight}`}
            className={`w-full max-h-[480px] ${
              project.thumbnailFit === "contain"
                ? "object-contain bg-black"
                : "object-cover"
            }`}
          />
        </motion.div>
      </section>

      {/* Overview, Problem, Objectives, Architecture, Implementation, Results */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-14 space-y-10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] mb-2 text-[#3898FF]">
            <Layers className="w-4 h-4" />
            Project Overview
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Problem Statement</h2>
          <p className={`text-sm sm:text-base leading-relaxed ${isLight ? "text-[#334155]" : "text-[#CCD6E2]/80"}`}>
            {project.problemStatement}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            className={`rounded-2xl border p-6 ${
              isLight ? "bg-[#CCD6E2]/15 border-[#334155]/20" : "bg-[#0a0b0e]/85 border-white/12"
            }`}
          >
            <h3 className="text-lg font-bold mb-3 text-[#3898FF]">Objectives</h3>
            <ul className="space-y-2.5 text-sm">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3898FF] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-2xl border p-6 ${
              isLight ? "bg-[#CCD6E2]/15 border-[#334155]/20" : "bg-[#0a0b0e]/85 border-white/12"
            }`}
          >
            <h3 className="text-lg font-bold mb-3 text-[#FFA116]">System Architecture</h3>
            <ul className="space-y-2.5 text-sm">
              {project.systemArchitecture.map((arch) => (
                <li key={arch} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFA116] shrink-0 mt-2" />
                  <span>{arch}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            className={`rounded-2xl border p-6 ${
              isLight ? "bg-[#CCD6E2]/15 border-[#334155]/20" : "bg-[#0a0b0e]/85 border-white/12"
            }`}
          >
            <h3 className="text-lg font-bold mb-3">Implementation</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              {project.implementation.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-2xl border p-6 ${
              isLight ? "bg-[#CCD6E2]/15 border-[#334155]/20" : "bg-[#0a0b0e]/85 border-white/12"
            }`}
          >
            <h3 className="text-lg font-bold mb-3 text-[#3898FF]">Results &amp; Outcomes</h3>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              {project.resultsOutcomes.map((res) => (
                <li key={res}>{res}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Key Functionalities */}
      <section
        className={`py-14 px-6 sm:px-10 border-y ${
          isLight ? "bg-[#CCD6E2]/15 border-[#334155]/15" : "bg-[#050507] border-white/10"
        }`}
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-8">Key Functionalities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {project.features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      isLight
                        ? "bg-[#3898FF]/15 text-[#3898FF]"
                        : "bg-[#3898FF]/15 text-[#3898FF]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-1">{feat.title}</h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isLight ? "text-[#334155]" : "text-[#CCD6E2]/70"
                      }`}
                    >
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-6">Technologies Used</h2>
        <div className="flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <div
              key={tech.name}
              className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3898FF] ${
                isLight
                  ? "bg-white border-[#334155]/20"
                  : "bg-[#0a0b0e] border-white/12"
              }`}
            >
              <img
                src={tech.icon}
                alt={`${tech.name} icon`}
                className="w-5 h-5 object-contain"
              />
              <span className="text-sm font-semibold">{tech.name}</span>
              <span
                className={`text-[11px] ${
                  isLight ? "text-[#334155]/75" : "text-[#CCD6E2]/65"
                }`}
              >
                · {tech.role}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
