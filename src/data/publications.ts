export interface PublicationItem {
  id: string;
  title: string;
  conference: string;
  presentationType: string;
  year: string;
  summary: string;
  repositoryUrl?: string;
}

export const publications: PublicationItem[] = [
  {
    id: "ieee-icec2nt-2026",
    title: "Venation-Aware Multi-Modal Deep Learning for Medicinal Plant Species Recognition",
    conference: "IEEE 2nd ICEC2NT 2026",
    presentationType: "Oral Presentation",
    year: "2026",
    summary:
      "Multi-modal deep learning research combining RGB leaf images, venation maps, and edge maps to improve automated medicinal plant species recognition.",
    repositoryUrl: "https://github.com/Muqthyar123/Venation_Analyses",
  },
];
