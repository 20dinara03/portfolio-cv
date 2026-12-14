export type ExperienceItem = {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  dateTime: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

/** Professional experience — reverse chronological */
export const experienceList: ExperienceItem[] = [
  {
    role: "Frontend Developer",
    company: "WebStead",
    companyUrl: "https://webstead.ru/",
    period: "August 2024 – October 2026",
    dateTime: "2024-08/2026-10",
    location: "Moscow, Russia",
    summary:
      "Developed and maintained commercial SaaS, e-commerce, and corporate web applications using React, Next.js, TypeScript, and JavaScript — with Claude, Cursor, and MCP tools as part of the engineering process.",
    bullets: [
      "Developed and maintained commercial SaaS, e-commerce, and corporate web applications using React, Next.js, TypeScript, and JavaScript",
      "Built reusable UI components and responsive interfaces using HTML5, CSS3, and SCSS, working with shared component libraries and design systems",
      "Collaborated with UI/UX designers using Figma to translate design specifications into functional web interfaces",
      "Implemented complex application workflows, including interactive dashboards, authentication interfaces, CRUD operations, form validation, and state management with Redux Toolkit",
      "Integrated REST APIs and improved existing frontend functionality",
      "Optimized frontend performance and investigated and resolved production issues",
      "Participated in code reviews and collaborative development using Git, feature branches, pull requests, and merge requests",
      "Contributed to application testing, debugging, maintainability, and code quality improvements",
      "Used Claude and Cursor for implementation planning, feature development, debugging, and refactoring",
      "Integrated MCP tools, including Figma MCP, and applied project-specific development rules",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "SCSS",
      "Redux Toolkit",
      "REST APIs",
      "Figma",
      "Cursor",
      "Claude",
      "MCP",
      "Playwright",
      "Git",
    ],
  },
  {
    role: "Junior Backend Developer",
    company: "Meridian LLC",
    period: "September 2023 – May 2024",
    dateTime: "2023-09/2024-05",
    location: "Kazan, Russia",
    summary:
      "Backend development for geospatial data management — Java/Spring Boot services, Python data processing, and spatial databases.",
    bullets: [
      "Developed backend services and REST APIs using Java and Spring Boot for geospatial data management",
      "Processed, validated, and transformed data collected through field surveys and drone imagery using Python",
      "Implemented spatial data storage and database queries using PostgreSQL, PostGIS, and Hibernate",
      "Worked with unit testing, debugging, and collaborative development workflows using JUnit, Git, and Docker",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Python",
      "PostgreSQL",
      "PostGIS",
      "Hibernate",
      "REST API",
      "Docker",
      "JUnit",
      "Git",
    ],
  },
];

/** @deprecated use experienceList */
export const experience = experienceList[0];
