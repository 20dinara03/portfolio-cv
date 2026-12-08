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
      "Developed commercial SaaS, e-commerce, and corporate applications using React, Next.js, TypeScript, and JavaScript — with Claude, Cursor, and MCP tools as part of the engineering process.",
    bullets: [
      "Developed commercial SaaS, e-commerce, and corporate applications using React, Next.js, TypeScript, and JavaScript",
      "Used Claude and Cursor for implementation planning, feature development, debugging, and refactoring",
      "Integrated MCP tools, including Figma MCP, and applied project-specific development rules",
      "Implemented REST API integrations, automated testing workflows, and code reviews to ensure software quality and maintainability",
      "Built interactive dashboards, authentication-related interfaces, CRUD functionality, complex forms, and reusable UI components",
      "Used Redux Toolkit for application state management where needed and delivered features through Git-based workflows",
      "Worked with existing codebases across SaaS, e-commerce, and corporate projects",
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "REST APIs",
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
      "Worked with unit testing, debugging, and development workflows using JUnit, Git, and Docker",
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
