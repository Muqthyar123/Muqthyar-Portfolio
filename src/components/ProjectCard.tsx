import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  item: ProjectItem;
  isLight: boolean;
}

export default function ProjectCard({ item, isLight }: ProjectCardProps) {
  const isContain = item.thumbnailFit === "contain";
  const thumbnailContent = (
    <div
      className={`relative h-48 overflow-hidden cursor-pointer ${
        isContain ? "bg-black" : isLight ? "bg-[#CCD6E2]/30" : "bg-black"
      }`}
    >
      <img
        src={item.thumbnail}
        alt={item.title}
        loading="lazy"
        className={`w-full h-full transition-transform duration-700 ${
          isContain
            ? "object-contain object-center px-1.5 pt-1.5 pb-6 group-hover:scale-[1.03]"
            : "object-cover group-hover:scale-105"
        }`}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t to-transparent ${
          isContain ? "from-black via-transparent" : "from-black/85 via-black/25"
        }`}
      />
      <div className="absolute inset-0 bg-[#3898FF]/0 group-hover:bg-[#3898FF]/5 transition-colors duration-300" />
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#3898FF]">
          {item.categoryLabel}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#CBD5E1]/90 opacity-0 group-hover:opacity-100 transition-opacity">
          Details <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );

  return (
    <article
      className={`group relative rounded-2xl border overflow-hidden transition-all duration-500 hover:-translate-y-2 backdrop-blur-md flex flex-col justify-between h-full ${
        isLight
          ? "border-[#334155]/20 bg-white hover:border-[#3898FF]/50 shadow-md shadow-[#334155]/10 hover:shadow-xl"
          : "border-white/12 bg-[#0a0b0e]/85 hover:border-[#3898FF]/45 hover:shadow-2xl hover:shadow-black/80"
      }`}
    >
      <div>
        <Link to={item.detailPath} className="block">
          {thumbnailContent}
        </Link>

        <div className="p-5 pb-3">
          <Link to={item.detailPath} className="block group/title">
            <h3
              className={`text-base font-bold leading-snug mb-2 transition-colors group-hover/title:text-[#3898FF] ${
                isLight ? "text-[#1E293B]" : "text-white"
              }`}
            >
              {item.title} {item.highlight}
            </h3>
          </Link>
          <p
            className={`text-xs leading-relaxed line-clamp-3 mb-4 ${
              isLight ? "text-[#334155]" : "text-[#CCD6E2]/75"
            }`}
          >
            {item.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${
                  isLight
                    ? "bg-[#CCD6E2]/35 border-[#334155]/20 text-[#1E293B]"
                    : "bg-white/[0.06] border-white/12 text-[#CBD5E1]"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`px-5 py-3.5 border-t flex items-center justify-between gap-2 ${
          isLight ? "border-[#334155]/15" : "border-[#CBD5E1]/10"
        }`}
      >
        <Link
          to={item.detailPath}
          className={`text-[11px] uppercase tracking-[0.18em] font-mono font-semibold transition-colors ${
            isLight
              ? "text-[#1E293B] hover:text-[#3898FF]"
              : "text-[#CBD5E1]/80 hover:text-[#3898FF]"
          }`}
        >
          View Case Study →
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${item.title}`}
              className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200 active:scale-95 ${
                isLight
                  ? "bg-[#3898FF]/10 border-[#3898FF]/40 text-[#3898FF] hover:bg-[#3898FF] hover:text-white"
                  : "bg-[#3898FF]/15 border-[#3898FF]/40 text-[#3898FF] hover:bg-[#3898FF] hover:text-[#1E293B]"
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${item.title}`}
              className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-200 active:scale-95 ${
                isLight
                  ? "bg-[#CCD6E2]/35 border-[#334155]/25 text-[#1E293B] hover:bg-[#1E293B] hover:text-white"
                  : "bg-white/[0.06] border-white/15 text-[#CBD5E1] hover:bg-[#CBD5E1] hover:text-black"
              }`}
            >
              <FaGithub className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
