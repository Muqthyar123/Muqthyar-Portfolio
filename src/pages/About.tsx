import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Award, BookOpen, Code2, Cpu, GraduationCap, MapPin } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";
import { publications } from "@/data/publications";
import { aboutTechStackGroups } from "@/data/skills";
import "./About.css";

const typingTexts = [
  "Software Engineer",
  "Full-Stack Developer",
  "Computer Science Engineering Student",
  "Research Enthusiast",
];

function TypingAnimation() {
  const [text, setText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    let delay = deleting ? 45 : 90;

    if (!deleting && text === currentText) {
      delay = 1600;
    }
    if (deleting && text === "") {
      delay = 400;
    }

    const timer = setTimeout(() => {
      if (!deleting) {
        if (text === currentText) {
          setDeleting(true);
        } else {
          setText(currentText.substring(0, text.length + 1));
        }
      } else {
        if (text === "") {
          setDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
        } else {
          setText(currentText.substring(0, text.length - 1));
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, textIndex]);

  return (
    <div className="typing-container">
      <span>{text}</span>
      <span className="typing-cursor">|</span>
    </div>
  );
}

function TechIcon({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="tech-card">
      <img
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}/${icon}-original.svg`}
        alt={`${name} icon`}
        className="tech-icon"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <span>{name}</span>
    </div>
  );
}

export default function About() {
  const { isLight } = useTheme();
  const base = import.meta.env.BASE_URL;

  return (
    <main className={`about-page ${isLight ? "about-light" : "about-dark"}`}>
      <section className="about-hero">
        <Link
          to="/"
          className="absolute top-5 left-5 sm:top-7 sm:left-8 z-20 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3898FF] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          Back to Portfolio
        </Link>

        <div className="hero-content">
          <p className="hero-label">ABOUT ME</p>
          <h1>
            Shaik Meera <span>Muqthyar</span>
          </h1>
          <h2>
            Software Engineer &amp; Full-Stack Developer
            <span className="hero-divider"> | </span>
            Computer Science Engineering Student
          </h2>
          <p className="hero-description">{PROFILE.aboutSummary}</p>
          <TypingAnimation />
        </div>

        <div className="hero-decoration">
          <div className="hero-circle" />
          <div className="hero-circle circle-two" />
        </div>
      </section>

      <section className="about-section">
        <div className="section-heading">
          <span className="section-tag">WHO I AM</span>
          <h2>
            Academic Profile <span>&amp; Research</span>
          </h2>
          <div className="heading-line" />
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              I am pursuing a <strong>{PROFILE.education.degree}</strong> in{" "}
              <strong>{PROFILE.education.field}</strong> at{" "}
              <strong>{PROFILE.education.institution}</strong> ({PROFILE.education.period}).
            </p>

            <ul className="about-list">
              <li>
                <Code2 className="w-5 h-5 text-[#3898FF] shrink-0 mt-1" />
                <span>
                  Experienced in Full-Stack Web Development with React.js, TypeScript, FastAPI, Flask, Node.js, Java, and Python.
                </span>
              </li>
              <li>
                <Cpu className="w-5 h-5 text-[#3898FF] shrink-0 mt-1" />
                <span>
                  Hands-on experience building real-time data pipelines (Kafka, Apache Airflow, Spark, PostgreSQL, Docker) during the Infosys Springboard internship.
                </span>
              </li>
              <li>
                <BookOpen className="w-5 h-5 text-[#FFA116] shrink-0 mt-1" />
                <span>
                  Research contributor and Oral Presenter at <strong>IEEE 2nd ICEC2NT 2026</strong> on Multi-Modal Deep Learning for Medicinal Plant Species Recognition.
                </span>
              </li>
              <li>
                <GraduationCap className="w-5 h-5 text-[#3898FF] shrink-0 mt-1" />
                <span>
                  Committed to clean architecture, scalable systems, and continuous learning.
                </span>
              </li>
            </ul>

            <div className="career-goals">
              <h3>Career Objectives</h3>
              <ul>
                <li>Build scalable, resilient full-stack applications and intelligent systems.</li>
                <li>Apply software engineering principles and data engineering workflows to real-world challenges.</li>
                <li>Continue advancing applied AI/ML research alongside production software development.</li>
              </ul>
            </div>

            <div className="learning-box">
              <h3>Research Publication</h3>
              {publications.map((pub) => (
                <div key={pub.id}>
                  <p className="font-semibold text-[#3898FF]">
                    {pub.title}
                  </p>
                  <p className="mt-1">
                    {pub.conference} · {pub.presentationType}
                  </p>
                </div>
              ))}
            </div>

            <p className="about-location inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#3898FF]" />
              {PROFILE.location}
            </p>
          </div>

          <div className="profile-card-sticky">
            <div
              className={`w-full max-w-[320px] rounded-2xl border p-4 shadow-xl ${
                isLight
                  ? "bg-white border-[#334155]/20"
                  : "bg-[#0a0b0e]/90 border-white/12 shadow-[0_20px_60px_rgba(0,0,0,0.85)]"
              }`}
            >
              <div className="w-full h-72 rounded-xl mb-4 bg-black overflow-hidden flex items-end justify-center">
                <img
                  src={`${base}assets/My-image-no-bag.png`}
                  alt={PROFILE.name}
                  className="w-full h-full object-contain object-bottom"
                />
              </div>
              <div className="text-center space-y-1">
                <h3
                  className={`font-bold text-lg ${
                    isLight ? "text-[#1E293B]" : "text-white"
                  }`}
                >
                  {PROFILE.name}
                </h3>
                <p className="text-xs font-mono text-[#3898FF]">
                  Software Engineer · Full-Stack Developer
                </p>
                <div className="pt-2 flex items-center justify-center gap-2 text-xs text-[#FFA116]">
                  <Award className="w-4 h-4" />
                  <span>IEEE 2nd ICEC2NT 2026 Presenter</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tech-section">
        <div className="section-heading">
          <span className="section-tag">MY SKILLS</span>
          <h2>
            Tech <span>Stack</span>
          </h2>
          <div className="heading-line" />
          <p className="tech-subtitle">
            Technologies and tools I use across full-stack engineering, data pipelines, and research.
          </p>
        </div>

        <div className="tech-categories">
          {aboutTechStackGroups.map((group) => (
            <div className="tech-category" key={group.category}>
              <h3>{group.category}</h3>
              <div className="tech-grid">
                {group.technologies.map((tech) => (
                  <TechIcon key={tech.name} name={tech.name} icon={tech.icon} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
