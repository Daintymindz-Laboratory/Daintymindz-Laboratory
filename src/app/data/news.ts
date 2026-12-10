export type Milestone = {
  date: string;
  title: string;
  summary: string;
  category: string;
  image?: string;
  imageAlt?: string;
  gallery?: {
    src: string;
    alt: string;
    caption: string;
    fit?: "cover" | "contain";
  }[];
  links?: { label: string; url: string }[];
  people?: { name: string; role: string; slug: string }[];
};

export const milestones: Milestone[] = [
  {
    date: "21 June 2019",
    title: "DaintyMindz begins with design, software, and words",
    category: "Our Beginning",
    image: "/images/news/daintymindz-original-logo.png",
    imageAlt: "The original DaintyMindz logo",
    summary:
      "DaintyMindz began as a creative and software services business, offering graphic and logo design alongside web and software development. Writing soon became part of the work as we helped clients shape ideas into thoughtful, compelling content. With our original hand-lettered identity and an ambitious spirit, we started building the foundation that would grow into a multidisciplinary research and technology company.",
    people: [
      { name: "Judith Vowels", role: "Founder & Chief Executive Officer", slug: "judith" },
    ],
  },
  {
    date: "2020–2021",
    title: "Writing becomes a core service",
    category: "Growth",
    summary:
      "By 2020, writing had become a core DaintyMindz service alongside our existing logo design, web design, and software work. The creative team expanded as new writers joined, developed their craft, and stepped into lead responsibilities. DaintyMindz was becoming a broader agency shaped by shared standards, mentorship, and an appetite for bigger opportunities.",
  },
  {
    date: "2022–2025",
    title: "A new look for a growing DaintyMindz",
    category: "Rebrand",
    image: "/images/news/daintymindz-2022-pencil-logo.png",
    imageAlt: "The second DaintyMindz logo featuring a pencil between the words",
    summary:
      "DaintyMindz began with software and creative design services, including web and logo design, before writing became the agency's primary focus. As the team and service portfolio matured, our identity evolved too. This second logo marked a more confident chapter as we landed major clients and contributed writing to Expat Guide Korea.",
  },
  {
    date: "4 January and 1 February 2026",
    title: "DaintyMindz Ltd is incorporated and unveils a new identity",
    category: "Company Milestone",
    image: "/images/news/daintymindz-2026-current-logo.png",
    imageAlt: "The current DaintyMindz circuit-inspired logo introduced in February 2026",
    summary:
      "On 4 January 2026, we proudly entered a new era as Dainty Mindz Ltd, a private company limited by shares. The incorporation formalised our evolution from a creative and software services business into a company bringing together research, data, machine learning, and software engineering. On 1 February 2026, we introduced our current circuit-inspired identity to represent this technology-led chapter. Company Registration No. 9161423.",
  },
  {
    date: "January 2026",
    title: "Gloria Njoku becomes a Junior Research Associate",
    category: "People",
    summary:
      "From joining our writing journey in 2020 to growing into a lead writer, Gloria's story has always reflected curiosity, commitment, and progress. In January 2026, we were delighted to welcome her into a new chapter as a Junior Research Associate in Data Operations and Machine Learning.",
    people: [
      {
        name: "Gloria Njoku",
        role: "Junior Research Associate, Data Operations & Machine Learning",
        slug: "gloria",
      },
    ],
  },
  {
    date: "1 February 2026",
    title: "Cynthia Osewemen and Anthony Eneh join DaintyMindz",
    category: "Leadership",
    summary:
      "We welcomed two accomplished professionals to help carry the DaintyMindz vision forward. Cynthia Osewemen joined as Head of Data Analytics, while Anthony Eneh took the helm of Software Engineering. Together, they brought deep operational, analytical, and engineering experience to our next phase of growth.",
    people: [
      { name: "Cynthia Osewemen", role: "Head of Data Analytics", slug: "cynthia" },
      {
        name: "Anthony Eneh",
        role: "Head of Software Engineering",
        slug: "anthony",
      },
    ],
  },
  {
    date: "22 June 2026",
    title: "Research beyond borders at KICS 2026",
    category: "Conference",
    summary:
      "DaintyMindz Laboratory proudly participated in the 2026 KICS Summer Conference in Jeju, South Korea. Anthony Eneh represented the team and presented our research, Explainable Bitter Gourd Freshness Detection using MobileNetV3 and GradCAM, to an international audience. From concept to conference, this milestone celebrates collaboration, innovation, and AI research designed for real-world food quality and agricultural impact. One Lab. Global Impact.",
    gallery: [
      {
        src: "/images/news/kics-2026/kics-announcement.jpeg",
        alt: "DaintyMindz Laboratory announcement for its research presentation at the 2026 KICS Summer Conference",
        caption: "DaintyMindz research presented at KICS 2026 in Jeju, South Korea",
        fit: "contain",
      },
      {
        src: "/images/news/kics-2026/anthony-presenting.jpeg",
        alt: "Anthony Eneh explaining the DaintyMindz bitter gourd freshness research to a conference attendee",
        caption: "Anthony Eneh presenting the team's explainable AI research to an international audience",
        fit: "contain",
      },
      {
        src: "/images/news/kics-2026/poster-discussion.jpeg",
        alt: "Anthony Eneh discussing the DaintyMindz research poster at KICS 2026",
        caption: "A closer discussion of the MobileNetV3 and GradCAM research poster",
        fit: "contain",
      },
    ],
    links: [
      {
        label: "View conference post",
        url: "https://www.instagram.com/p/DZ4tzemFyXz/",
      },
    ],
    people: [
      { name: "Gloria Njoku", role: "Co-author", slug: "gloria" },
      { name: "Cynthia Osewemen", role: "Co-author", slug: "cynthia" },
      {
        name: "Anthony Eneh",
        role: "Conference Representative & Co-author",
        slug: "anthony",
      },
      { name: "Judith Vowels", role: "Co-author", slug: "judith" },
    ],
  },
  {
    date: "August 2026",
    title: "Four Research Associates join the 2026 Summer Programme",
    category: "2026 Summer Research Associate Programme",
    summary:
      "The DaintyMindz 2026 Summer Research Associate Programme came to life, and what a welcome it was! We were thrilled to receive four talented professionals across Machine Learning, Data Operations, Data Analytics, and Software Engineering. Their arrival strengthened our ability to turn rigorous ideas into practical, real-world impact.",
    people: [
      { name: "Kings Opara", role: "Summer Research Associate, Machine Learning", slug: "kings" },
      { name: "Victory Ikpeyi", role: "Summer Research Associate, Data Operations", slug: "victory" },
      { name: "Tobi Allison", role: "Summer Research Associate, Data Analytics", slug: "tobi" },
      {
        name: "Collins Ugwu",
        role: "Summer Research Associate, Software Engineering",
        slug: "collins",
      },
    ],
  },
  {
    date: "1 September 2026",
    title: "FreshLab-Tomato is published",
    category: "Open Research Dataset",
    image: "/images/projects/freshlab-tomato-cover.webp",
    imageAlt: "Cover of the FreshLab-Tomato longitudinal shelf-life dataset",
    summary:
      "Great news for the DaintyMindz team! FreshLab-Tomato: A Longitudinal Shelf-Life Dataset is now publicly available through IEEE DataPort and Zenodo. Special recognition goes to Gloria Iheoma Njoku for her dedication and excellent work in data collection and organisation. Congratulations to the entire team on turning careful, sustained research into an open resource for shelf-life assessment and spoilage prediction.",
    links: [
      { label: "View dataset", url: "https://doi.org/10.21227/wvqh-5c80" },
      {
        label: "View on Zenodo",
        url: "https://zenodo.org/records/22239910",
      },
    ],
    people: [
      {
        name: "Gloria Njoku",
        role: "Data Collection & Organisation",
        slug: "gloria",
      },
      { name: "Anthony Eneh", role: "Co-author", slug: "anthony" },
      { name: "Cynthia Osewemen", role: "Co-author", slug: "cynthia" },
      { name: "Judith Vowels", role: "Co-author", slug: "judith" },
    ],
  },
  {
    date: "1 October 2026",
    title: "Cynthia Osewemen becomes Managing Director and COO",
    category: "Leadership",
    summary:
      "Today, we celebrate a new leadership chapter as Cynthia Osewemen becomes Managing Director and Chief Operating Officer of DaintyMindz Laboratory. After joining us in February as Lead, Data Analytics, Cynthia brought clarity, discipline, and generous mentorship to our work. We are delighted to see her lead the company's operations into its next season of growth.",
    people: [
      { name: "Cynthia Osewemen", role: "Managing Director & Chief Operating Officer", slug: "cynthia" },
    ],
  },
  {
    date: "2 December 2026",
    title: "FreshLab-Okro is published and live",
    category: "Open Research Dataset",
    image: "/images/projects/freshlab-okro-pipeline.png",
    imageAlt: "FreshLab-Okro longitudinal okra deterioration dataset pipeline",
    summary:
      "FreshLab-Okro: A Longitudinal Dataset of Okra Deterioration is now live on IEEE DataPort and Zenodo. Led by Victory Ikpeyi, this open release follows 40 okra pods across five storage conditions from Day 0 through Day 20, bringing together 7,317 photographs and 2,440 scored observation records. We are proud to share a carefully documented resource for postharvest research, food-quality assessment, and computer vision. Another DaintyMindz idea has grown into open research for real-world impact.",
    links: [
      {
        label: "View on IEEE DataPort",
        url: "https://ieee-dataport.org/documents/freshlab-okro-longitudinal-dataset-okra-deterioration",
      },
      {
        label: "View on Zenodo",
        url: "https://zenodo.org/records/24733514",
      },
    ],
    people: [
      { name: "Victory Ikpeyi", role: "Lead Author", slug: "victory" },
      { name: "Anthony Eneh", role: "Co-author", slug: "anthony" },
      { name: "Cynthia Osewemen", role: "Co-author", slug: "cynthia" },
      { name: "Judith Vowels", role: "Co-author", slug: "judith" },
    ],
  },
];
