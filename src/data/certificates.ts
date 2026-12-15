const base = import.meta.env.BASE_URL;

export interface CertificateItem {
  title: string;
  tech: string;
  thumbnail: string;
  pdf?: string;
  note?: string;
}

export const certificates: CertificateItem[] = [
  {
    title: "IEEE 2nd ICEC2NT 2026 — Conference Certificate",
    tech: "Research Paper Presentation",
    thumbnail: `${base}assets/cert_conference.png`,
    pdf: `${base}certificates/conference_certificate.pdf`,
  },
  {
    title: "NPTEL — Programming In Java",
    tech: "IIT Kharagpur · Elite (90%)",
    thumbnail: `${base}assets/cert_nptel_java.png`,
    pdf: `${base}certificates/nptel_java_certificate.pdf`,
  },
  {
    title: "Generative AI — Google Cloud (L4G)",
    tech: "22 Skill Badges · GAIL Pathways",
    thumbnail: `${base}assets/cert_l4g_genai.png`,
    pdf: `${base}certificates/l4g_genai_certificate.pdf`,
  },
  {
    title: "HacXLerate 2025 — National Hackathon",
    tech: "byteXL · Team INNOCO",
    thumbnail: `${base}assets/cert_hackathon.png`,
    pdf: `${base}certificates/hacxlerate_hackathon.pdf`,
  },
];

export const internships: CertificateItem[] = [
  {
    title: "Infosys Springboard — Internship 6.0",
    tech: "Enterprise ETL Workflows · Feb–Apr 2026",
    thumbnail: `${base}assets/cert_infosys.png`,
    pdf: `${base}certificates/infosys_internship.pdf`,
  },
];

export const educationCertificates: CertificateItem[] = [
  {
    title: "B.Tech — Computer Science & Engineering",
    tech: "Narasaraopeta Engineering College · 2023–2027",
    thumbnail: `${base}assets/cert_nec_preview.png`,
  },
];
