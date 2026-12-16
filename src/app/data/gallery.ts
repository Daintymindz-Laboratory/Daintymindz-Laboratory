export type GalleryCategory =
  | "Conferences"
  | "Research in the field"
  | "Building the lab"
  | "People at work";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  featured?: boolean;
};

export const galleryImages: GalleryImage[] = [
  { src: "/images/gallery/kics-presentation-01.jpg", alt: "DaintyMindz research being presented at KICS 2026", caption: "Anthony Eneh presents DaintyMindz research at the KICS 2026 Summer Conference in Jeju, South Korea.", category: "Conferences", featured: true },
  { src: "/images/gallery/kics-presentation-02.jpg", alt: "Conference visitor engaging with a DaintyMindz research poster", caption: "A conference visitor engages with our explainable bitter gourd freshness research.", category: "Conferences" },
  { src: "/images/gallery/kics-2026-research.jpg", alt: "DaintyMindz KICS 2026 research announcement", caption: "DaintyMindz research represented internationally at KICS 2026.", category: "Conferences", featured: true },
  { src: "/images/gallery/freshlab-okro-01.jpg", alt: "Victory Ikpeyi photographing okra samples", caption: "Victory Ikpeyi documents FreshLab-Okro samples under controlled lighting.", category: "Research in the field", featured: true },
  { src: "/images/gallery/freshlab-okro-02.jpg", alt: "FreshLab-Okro sample photography setup", caption: "A closer look at the image-capture setup used to build the FreshLab-Okro dataset.", category: "Research in the field" },
  { src: "/images/gallery/freshlab-okro-03.jpg", alt: "Researcher arranging okra samples for documentation", caption: "Preparing labelled okra samples for consistent longitudinal documentation.", category: "Research in the field" },
  { src: "/images/gallery/building-the-lab-01.jpg", alt: "DaintyMindz team member working at a computer", caption: "Behind the scenes of software and research delivery at DaintyMindz.", category: "Building the lab", featured: true },
  { src: "/images/gallery/building-the-lab-02.jpg", alt: "DaintyMindz team member at a multi-screen workstation", caption: "Building, reviewing and improving the systems behind our work.", category: "Building the lab" },
  { src: "/images/gallery/building-the-lab-03.jpg", alt: "DaintyMindz team member working beside a whiteboard", caption: "A working session where ideas move from the whiteboard into code.", category: "Building the lab" },
  { src: "/images/gallery/team-at-work-01.jpg", alt: "DaintyMindz team member in branded lab wear", caption: "DaintyMindz people, proudly representing the laboratory wherever they work.", category: "People at work", featured: true },
  { src: "/images/gallery/team-at-work-02.jpg", alt: "DaintyMindz team member in an office", caption: "A day at work in DaintyMindz lab wear.", category: "People at work" },
  { src: "/images/gallery/team-at-work-03.jpg", alt: "DaintyMindz team member wearing a branded cap", caption: "The people behind the research, data and technology.", category: "People at work", featured: true },
  { src: "/images/gallery/team-at-work-04.jpg", alt: "DaintyMindz team member at a workstation", caption: "Working from the lab, connected to a wider research community.", category: "People at work" },
];

export const galleryCategories: GalleryCategory[] = [
  "Research in the field",
  "Conferences",
  "Building the lab",
  "People at work",
];
