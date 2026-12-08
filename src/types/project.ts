export type ProjectStatus =
  | "Live"
  | "Completed"
  | "In Development"
  | "Planned"
  | "Private";

export type ProjectCategory =
  | "Frontend"
  | "Full-Stack"
  | "Backend"
  | "AI"
  | "Machine Learning"
  | "Generative AI"
  | "Mobile & IoT"
  | "E-commerce"
  | "Computer Vision"
  | "Academic";

export type CaseStudy = {
  productContext: string;
  myRole: string;
  whatIBuilt: string[];
  technicalImplementation: string[];
  challenges?: string[];
  result: string;
  /** Optional structured subsections for AI-heavy projects */
  sections?: {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
  metrics?: {
    label: string;
    value: string;
    note?: string;
  }[];
  comparisonRows?: {
    label: string;
    values: Record<string, string | number>;
  }[];
};

export type Project = {
  id: string;
  name: string;
  year?: string;
  type: "commercial" | "academic" | "personal" | "planned";
  status: ProjectStatus;
  featured: boolean;
  commercial: boolean;
  categories: ProjectCategory[];
  description: string;
  role: string;
  stack: string[];
  responsibilities?: string[];
  technicalHighlights?: string[];
  /** Development used AI assistants — not the same as AI-powered product features */
  aiAssistedDevelopment?: boolean;
  collaborators?: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  liveUrlLabel?: string;
  secondaryUrl?: string;
  secondaryUrlLabel?: string;
  githubUrl?: string;
  caseStudy?: CaseStudy;
  companyVisible?: boolean;
};
