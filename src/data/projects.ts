import {
  BrainCircuit,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Layout,
  MonitorCheck,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const base = import.meta.env.BASE_URL;

export interface ProjectItem {
  slug: string;
  categoryLabel: string;
  subtitle: string;
  title: string;
  highlight: string;
  description: string;
  tagline: string;
  thumbnail: string;
  thumbnailFit?: "cover" | "contain";
  github?: string;
  liveUrl?: string;
  detailPath: string;
  tags: string[];
  problemStatement: string;
  objectives: string[];
  systemArchitecture: string[];
  implementation: string[];
  resultsOutcomes: string[];
  features: { icon: LucideIcon; title: string; description: string }[];
  technologies: { name: string; role: string; icon: string }[];
}

export const projects: ProjectItem[] = [
  {
    slug: "venation-analyses",
    categoryLabel: "AI / DEEP LEARNING RESEARCH",
    subtitle: "IEEE 2nd ICEC2NT 2026 · Oral Presentation",
    title: "Venation-Aware Multi-Modal",
    highlight: "Deep Learning",
    description:
      "A deep learning research project combining RGB images, venation maps and edge maps to recognize medicinal plant species using multi-modal deep learning architectures.",
    tagline:
      "Multi-modal medicinal plant species recognition combining RGB imagery, venation maps, and edge-structural representations with a FastAPI + React inference workspace.",
    thumbnail: `${base}assets/medicinal_plant_recognition.png`,
    github: "https://github.com/Muqthyar123/Venation_Analyses",
    detailPath: "/project/venation-analyses",
    tags: ["Python", "TensorFlow", "OpenCV", "ResNet-50", "CNN"],
    problemStatement:
      "Medicinal plant species often exhibit subtle inter-species visual similarities in RGB leaf photos alone, causing standard single-stream classifiers to misclassify morphologically close specimens under varying lighting and background conditions.",
    objectives: [
      "Extract and combine complementary leaf representations: RGB color/texture, morphological venation maps, and edge-structure maps.",
      "Design and evaluate multi-modal deep learning architectures (ResNet-50, DualStream CNN, VenationNet, HybridNet-MSVD).",
      "Expose an interactive FastAPI + React interface supporting dataset browsing, single/batch prediction, and venation preprocessing previews.",
    ],
    systemArchitecture: [
      "Preprocessing Layer (OpenCV): Generates normalized RGB inputs alongside extracted leaf venation and edge maps.",
      "Multi-Modal Feature Fusion (TensorFlow / Keras): Parallel convolutional backbones including ResNet-50 and dual-stream encoders.",
      "Serving & Visualization (FastAPI + React): REST endpoints for model selection, batch inference, and processed venation preview.",
    ],
    implementation: [
      "Built the image preprocessing pipeline using OpenCV to isolate leaf vascular patterns and structural edges.",
      "Trained and benchmarked multi-modal CNN and ResNet-50 pipelines in Python and TensorFlow.",
      "Packaged the FastAPI backend (`backend_Venation`) and React/TanStack frontend (`frontend_Venation`) with Docker Compose.",
    ],
    resultsOutcomes: [
      "Accepted and presented as an Oral Presentation at IEEE 2nd ICEC2NT 2026.",
      "Delivered a full reproducible end-to-end research prototype supporting multi-model inference and visual venation inspection.",
    ],
    features: [
      {
        icon: BrainCircuit,
        title: "Multi-Modal Feature Fusion",
        description:
          "Combines RGB leaf imagery with extracted venation maps and edge maps for richer botanical representation.",
      },
      {
        icon: Eye,
        title: "Processed Venation Previews",
        description:
          "Visualizes intermediate vascular and edge-map transformations alongside species predictions.",
      },
      {
        icon: Cpu,
        title: "Multi-Architecture Evaluation",
        description:
          "Supports switching across ResNet-50, DualStream CNN, VenationNet, and HybridNet-MSVD pipelines.",
      },
      {
        icon: Layers,
        title: "Batch & Single Inference API",
        description:
          "FastAPI service powering dataset browsing, single-image classification, and batch evaluation.",
      },
    ],
    technologies: [
      {
        name: "Python",
        role: "Core Language",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "TensorFlow",
        role: "Deep Learning",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg",
      },
      {
        name: "OpenCV",
        role: "Venation & Edge Maps",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg",
      },
      {
        name: "FastAPI",
        role: "Inference Backend",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "React",
        role: "Research UI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
    ],
  },
  {
    slug: "session-monitoring-system",
    categoryLabel: "FULL-STACK WEB PLATFORM",
    subtitle: "Academic Operations · Web Application",
    title: "Session Monitoring",
    highlight: "System",
    description:
      "A web-based platform for managing and monitoring academic session-related activities.",
    tagline:
      "A centralized web platform built with React, FastAPI, Python, and MongoDB to schedule, track, and monitor academic sessions and activity records cleanly.",
    thumbnail: `${base}assets/project_session.png`,
    detailPath: "/project/session-monitoring-system",
    tags: ["React", "FastAPI", "Python", "MongoDB"],
    problemStatement:
      "Tracking academic sessions, participant attendance, and session milestones across spreadsheets or manual logs leads to fragmented visibility and delayed reporting.",
    objectives: [
      "Provide a unified dashboard for creating, updating, and monitoring academic session workflows.",
      "Build fast, validated REST APIs in FastAPI backed by flexible MongoDB document storage.",
      "Deliver an intuitive React frontend for real-time status filtering and structured session logs.",
    ],
    systemArchitecture: [
      "Client Layer (React): Responsive session management interface with filtering, status views, and activity forms.",
      "API Layer (FastAPI / Python): Async REST endpoints with Pydantic schema validation and clean routing.",
      "Data Layer (MongoDB): Document collections storing session schedules, activity logs, and monitoring records.",
    ],
    implementation: [
      "Designed modular REST API routes in FastAPI for session lifecycle management and status updates.",
      "Modeled session records and monitoring logs in MongoDB for fast querying.",
      "Built responsive React components enabling streamlined monitoring and administrative review.",
    ],
    resultsOutcomes: [
      "Replaced fragmented manual session tracking with a structured, searchable web application.",
      "Established clean separation between React UI, FastAPI business logic, and MongoDB persistence.",
    ],
    features: [
      {
        icon: MonitorCheck,
        title: "Session Activity Tracking",
        description:
          "Centralized view of active, upcoming, and completed academic sessions with status indicators.",
      },
      {
        icon: Server,
        title: "FastAPI REST Backend",
        description:
          "High-performance Python API layer with strict request validation and modular endpoints.",
      },
      {
        icon: Database,
        title: "MongoDB Persistence",
        description:
          "Flexible NoSQL storage for session schedules, metadata, and activity audit entries.",
      },
      {
        icon: ShieldCheck,
        title: "Structured Workflows",
        description:
          "Consistent validation and error handling across session creation and monitoring updates.",
      },
    ],
    technologies: [
      {
        name: "React",
        role: "Frontend UI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "FastAPI",
        role: "Backend API",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Python",
        role: "Server Logic",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "MongoDB",
        role: "Database",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      },
    ],
  },
  {
    slug: "marketflow-etl",
    categoryLabel: "DATA ENGINEERING PIPELINE",
    subtitle: "Infosys Springboard · Feb 2026 – Apr 2026",
    title: "MarketFlow –",
    highlight: "Crypto ETL Pipeline",
    description:
      "An automated cryptocurrency data pipeline that collects, processes, stores and analyzes real-time cryptocurrency market information.",
    tagline:
      "Automated end-to-end cryptocurrency ETL platform orchestrating ingestion, stream & Spark processing, PostgreSQL/MinIO storage, and live analytics dashboards.",
    thumbnail: `${base}assets/project_marketflow.png`,
    github: "https://github.com/Muqthyar123/ETL-crypto_currency",
    detailPath: "/project/marketflow-etl",
    tags: ["Python", "Kafka", "PostgreSQL", "MinIO", "Apache Airflow", "Docker"],
    problemStatement:
      "Cryptocurrency markets emit high-frequency price and volume changes continuously; manual extraction cannot guarantee reliable historical storage, schema consistency, or timely alerting.",
    objectives: [
      "Automate scheduled and streaming extraction of live cryptocurrency market feeds.",
      "Transform and clean raw market records reliably with Apache Airflow DAGs and distributed processing jobs.",
      "Persist structured analytics in PostgreSQL alongside object storage in MinIO inside reproducible Docker containers.",
    ],
    systemArchitecture: [
      "Ingestion & Orchestration: Apache Airflow DAGs and Kafka streams coordinate periodic and real-time market extraction.",
      "Transformation Engine: Python & Spark jobs normalize market metrics, timestamps, and volatility indicators.",
      "Storage & Analytics: PostgreSQL serves analytical queries while MinIO archives raw/processed datasets, visualized via an analytics dashboard.",
    ],
    implementation: [
      "Authored modular Airflow DAGs and Python/Spark transformation jobs under `dags/` and `spark-jobs/`.",
      "Containerized Airflow, Kafka, PostgreSQL, MinIO, and dashboard services with Docker Compose.",
      "Added monitoring, logging, and alerting views inside `dashboard/` to inspect pipeline health and market trends.",
    ],
    resultsOutcomes: [
      "Successfully delivered during the Infosys Springboard internship (Feb 2026 – Apr 2026).",
      "Fully reproducible containerized ETL stack enabling continuous market ingestion and trend monitoring.",
    ],
    features: [
      {
        icon: Workflow,
        title: "Airflow DAG Orchestration",
        description:
          "Automated extract, transform, and load schedules with retry policies and task monitoring.",
      },
      {
        icon: Database,
        title: "PostgreSQL & MinIO Storage",
        description:
          "Combines relational analytical tables in PostgreSQL with scalable object storage in MinIO.",
      },
      {
        icon: Sparkles,
        title: "Real-Time Stream & Spark Jobs",
        description:
          "Processes high-volume cryptocurrency market metrics with Kafka and Spark pipelines.",
      },
      {
        icon: GitBranch,
        title: "Containerized Deployment",
        description:
          "Multi-service Docker Compose setup for consistent local and cloud execution.",
      },
    ],
    technologies: [
      {
        name: "Python",
        role: "ETL & Jobs",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "Apache Airflow",
        role: "Orchestration",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apacheairflow/apacheairflow-original.svg",
      },
      {
        name: "Apache Kafka",
        role: "Streaming",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg",
      },
      {
        name: "PostgreSQL",
        role: "Warehouse DB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "Docker",
        role: "Containers",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
    ],
  },
  {
    slug: "ai-business-meeting-assistant",
    categoryLabel: "AI FULL-STACK & VOICE ASSISTANT",
    subtitle: "React + FastAPI + LangGraph · Live Hosted",
    title: "AI Business",
    highlight: "Meeting Assistant",
    description:
      "End-to-end AI meeting intelligence platform combining a React 18 dashboard, desktop live speech-to-text assistant, and FastAPI + LangGraph reasoning pipeline.",
    tagline:
      "Production-oriented meeting intelligence workspace supporting audio/document ingestion, transcript editing, AI insights, decision logs, and Kanban task execution.",
    thumbnail: `${base}assets/AI%20Business%20Assientent.png`,
    thumbnailFit: "contain",
    github: "https://github.com/Muqthyar123/AI_Business_Meeting_Assistant",
    liveUrl: "https://ai-business-meeting-assistant.vercel.app",
    detailPath: "/project/ai-business-meeting-assistant",
    tags: ["React", "FastAPI", "Python", "MongoDB", "Docker"],
    problemStatement:
      "Teams spend hours in meetings only to lose action items, key decisions, and follow-up ownership across scattered notes and recordings.",
    objectives: [
      "Capture live meeting speech and uploaded audio/documents into clean, editable transcripts.",
      "Extract structured decisions, executive summaries, and actionable tasks using an AI reasoning pipeline.",
      "Track extracted tasks inside an integrated workspace dashboard with exportable reports.",
    ],
    systemArchitecture: [
      "Web Workspace (React 18 + Tailwind CSS): Executive dashboard, transcript editor, AI insights, and Kanban board.",
      "Desktop Voice Assistant (Python + faster-whisper): Live WASAPI system-audio loopback and floating STT widget.",
      "Backend Pipeline (FastAPI + LangGraph + MongoDB): Structured LLM orchestration and persistent meeting storage.",
    ],
    implementation: [
      "Built the React 18 frontend (`frontend/`) deployed to Vercel for live meeting workspace management.",
      "Implemented the FastAPI + LangGraph backend (`backend/`) connected to MongoDB Atlas.",
      "Developed the Windows desktop voice assistant (`desktop/`, `main.py`, `GUI.py`) using faster-whisper.",
    ],
    resultsOutcomes: [
      "Live web workspace deployed at ai-business-meeting-assistant.vercel.app.",
      "Unified web + desktop + AI pipeline architecture in a single modular repository.",
    ],
    features: [
      {
        icon: BrainCircuit,
        title: "LangGraph AI Insights",
        description:
          "Extracts summaries, action items, and decision logs automatically from meeting transcripts.",
      },
      {
        icon: Layout,
        title: "Kanban Execution Board",
        description:
          "Converts extracted action items into trackable tasks inside the meeting workspace.",
      },
      {
        icon: Cpu,
        title: "Desktop Voice Capture",
        description:
          "Lightweight floating desktop assistant with faster-whisper speech-to-text transcription.",
      },
      {
        icon: Rocket,
        title: "Live Cloud Frontend",
        description:
          "Deployed on Vercel with FastAPI and Docker support for full-stack operation.",
      },
    ],
    technologies: [
      {
        name: "React",
        role: "Frontend App",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "FastAPI",
        role: "AI Backend",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "Python",
        role: "Voice & Pipeline",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "MongoDB",
        role: "Persistence",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Docker",
        role: "Containerization",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
      },
    ],
  },
  {
    slug: "personal-portfolio",
    categoryLabel: "PERSONAL PORTFOLIO WEBSITE",
    subtitle: "React 19 + TypeScript + Three.js",
    title: "Personal",
    highlight: "Portfolio",
    description:
      "An interactive developer portfolio featuring a 3D physics lanyard ID card, animated workstation, pull-cord theme lamp, and 3D technology sphere.",
    tagline:
      "Responsive React 19 + TypeScript portfolio combining Framer Motion choreography, Three.js / Rapier physics, and modular project & resume routes.",
    thumbnail: `${base}assets/Portfolio-website-image.png`,
    thumbnailFit: "contain",
    github: "https://github.com/Muqthyar123/Muqthyar-Portfolio",
    liveUrl: "https://muqthyar-portfolio.vercel.app/",
    detailPath: "/project/personal-portfolio",
    tags: ["React", "TypeScript", "Tailwind CSS", "Three.js", "Framer Motion"],
    problemStatement:
      "Static single-page resumes rarely showcase interactive frontend engineering, 3D graphics capability, and structured system architecture together.",
    objectives: [
      "Create an engaging, responsive developer portfolio with interactive 3D and motion-driven sections.",
      "Present projects, IEEE research publication, skills, and resume seamlessly across desktop and mobile.",
      "Support accessible keyboard navigation, theme persistence, and reduced-motion preferences.",
    ],
    systemArchitecture: [
      "UI & Routing (React 19 + React Router): Multi-route SPA with `/`, `/about`, `/project/:slug`, and `/resume`.",
      "3D & Physics (Three.js + R3F + Rapier + Meshline): Interactive hanging lanyard ID card with real physics.",
      "Styling & Motion (Tailwind CSS 4 + Framer Motion): Theme-aware dark/light surfaces with custom CSS variables.",
    ],
    implementation: [
      "Built the animated developer workstation, pull-cord ThemeLamp, and 3D Fibonacci tech sphere.",
      "Structured modular TypeScript data files for projects, skills, certificates, and publications.",
      "Integrated printable/downloadable resume preview backed by real PDF delivery.",
    ],
    resultsOutcomes: [
      "Responsive across mobile, tablet, laptop, and desktop viewports with zero horizontal overflow.",
      "Live deployed at muqthyar-portfolio.vercel.app with Vercel SPA routing.",
    ],
    features: [
      {
        icon: Layout,
        title: "Animated Workstation",
        description:
          "Monitor with live scrolling code, spinning CPU fan, animated cables, and mechanical key ripples.",
      },
      {
        icon: Palette,
        title: "Pull-Cord Theme Lamp",
        description:
          "Interactive elastic pull-cord lamp in the navbar toggling Dark and Light modes.",
      },
      {
        icon: Sparkles,
        title: "3D Physics ID Card",
        description:
          "Draggable Three.js + Rapier physics lanyard badge with real-time rope simulation.",
      },
      {
        icon: Rocket,
        title: "Multi-Route Architecture",
        description:
          "Dedicated `/about`, `/project/:slug`, and `/resume` routes with Vercel SPA fallback.",
      },
    ],
    technologies: [
      {
        name: "React",
        role: "Frontend UI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "TypeScript",
        role: "Type Safety",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
      },
      {
        name: "Three.js",
        role: "3D Graphics",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg",
      },
      {
        name: "Tailwind CSS",
        role: "Design System",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
    ],
  },
];
