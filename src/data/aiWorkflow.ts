export type WorkflowStep = {
  step: number;
  title: string;
  description: string;
  tools: string[];
};

export const aiWorkflowSteps: WorkflowStep[] = [
  {
    step: 1,
    title: "Requirements & Specifications",
    description:
      "Clarify product goals, constraints, and acceptance criteria before implementation.",
    tools: ["Specs", "Acceptance criteria"],
  },
  {
    step: 2,
    title: "AI-assisted Planning",
    description:
      "Break work into structured phases with checkpoints, using AI to explore options while keeping decisions engineer-owned.",
    tools: ["Claude Code", "Cursor", "Spec-driven Development"],
  },
  {
    step: 3,
    title: "Agentic Implementation",
    description:
      "Implement features with AI coding assistants under project-specific rules — without accepting generated code blindly.",
    tools: ["Cursor", "Claude Code", "Cursor Rules"],
  },
  {
    step: 4,
    title: "MCP & Tool Integration",
    description:
      "Connect development agents to external context and tools via Model Context Protocol where it improves accuracy.",
    tools: ["MCP", "Custom MCP Servers", "Figma MCP", "Claude Skills"],
  },
  {
    step: 5,
    title: "Automated Testing",
    description:
      "Validate behaviour with unit, integration, and end-to-end suites — including AI-assisted test authoring.",
    tools: ["Playwright", "Maestro", "Pytest", "JUnit", "Catch2"],
  },
  {
    step: 6,
    title: "Critical Code Review",
    description:
      "Review AI-generated and human-written changes for correctness, maintainability, and requirement alignment.",
    tools: ["Git", "AI-assisted Code Review"],
  },
  {
    step: 7,
    title: "Debugging & Refactoring",
    description:
      "Investigate failures, refactor safely, and keep regressions under control.",
    tools: ["AI-assisted Debugging", "AI-assisted Refactoring", "Git"],
  },
  {
    step: 8,
    title: "Validation & Evaluation",
    description:
      "Measure AI effectiveness with benchmarks, schema checks, and practical product results — not assumptions.",
    tools: ["Benchmark Testing", "AI Evaluation", "Structured JSON Output"],
  },
  {
    step: 9,
    title: "Documentation & Delivery",
    description:
      "Document decisions, protect credentials, and deliver changes through controlled Git-based workflows.",
    tools: ["Git", "GitHub", "GitLab", "Responsible AI"],
  },
];
