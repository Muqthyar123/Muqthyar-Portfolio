export interface TechOrbItem {
  name: string;
  icon: string;
  color: string;
  invertInLight?: boolean;
}

export interface SkillCategoryGroup {
  index: string;
  title: string;
  iconType: "concepts" | "fullstack" | "databases";
  skills: string[];
}

export const techSphereItems: TechOrbItem[] = [
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", color: "#FFA116" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E", color: "#FFA116" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6", color: "#3898FF" },
  { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB", color: "#3898FF" },
  { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB", color: "#3898FF" },
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26", color: "#FFA116" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css/1572B6", color: "#3898FF" },
  { name: "Tailwind", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", color: "#3898FF" },
  { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688", color: "#3898FF" },
  { name: "Flask", icon: "https://cdn.simpleicons.org/flask/FFFFFF", color: "#CBD5E1", invertInLight: true },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933", color: "#3898FF" },
  { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248", color: "#3898FF" },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1", color: "#3898FF" },
  { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3ECF8E", color: "#3898FF" },
  { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED", color: "#3898FF" },
  { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032", color: "#FFA116" },
  { name: "GitHub", icon: "https://cdn.simpleicons.org/github/FFFFFF", color: "#CBD5E1", invertInLight: true },
  { name: "Colab", icon: "https://cdn.simpleicons.org/googlecolab/F9AB00", color: "#FFA116" },
];

export const skillCategories: SkillCategoryGroup[] = [
  {
    index: "01",
    title: "CONCEPTS",
    iconType: "concepts",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS"],
  },
  {
    index: "02",
    title: "FULLSTACK DEVELOPMENT",
    iconType: "fullstack",
    skills: ["Java", "HTML", "React.js", "Node.js", "Tailwind CSS"],
  },
  {
    index: "03",
    title: "DATABASES & TOOLS",
    iconType: "databases",
    skills: ["MySQL", "MongoDB", "REST APIs", "Git & GitHub"],
  },
];

export const aboutTechStackGroups = [
  {
    category: "Programming Languages",
    technologies: [
      { name: "Java", icon: "java" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "azuresqldatabase" },
    ],
  },
  {
    category: "Frontend Development",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    category: "Backend Development",
    technologies: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Flask", icon: "flask" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Python", icon: "python" },
    ],
  },
  {
    category: "Databases",
    technologies: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    category: "Tools & Infrastructure",
    technologies: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];
