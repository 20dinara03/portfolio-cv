import type { Project } from "@/types/project";

/**
 * AI / ML / Agentic engineering projects.
 * Public SUI AI/ML repos are linked via githubUrl.
 * Collaborative third-party repos (document analysis, shooting) stay unlinked.
 */
export const aiFeaturedProjects: Project[] = [
  {
    id: "ai-legal-platform",
    name: "AI-Powered Legal Services Platform",
    year: "2026",
    type: "personal",
    status: "In Development",
    featured: true,
    commercial: false,
    categories: ["AI", "Generative AI", "Full-Stack"],
    role: "Generative AI · LLM Integration · Agentic Engineering · Responsible AI",
    description:
      "Independent full-stack legal services platform for a real legal business — AI-powered assistance, service management, inquiry handling, and appointment booking, built with controlled LLM execution and Responsible AI practices.",
    stack: [
      "Claude Code",
      "Cursor",
      "YandexGPT 5.1",
      "LLM Integration",
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Zod",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Playwright",
    ],
    image: "/projects/ai-legal-platform.jpg",
    imageAlt: "AI-powered legal services platform abstract cover",
    aiAssistedDevelopment: true,
    technicalHighlights: [
      "Modular LLM gateway with mock/live modes and Zod-validated structured JSON",
      "18 synthetic AI benchmark scenarios + controlled live LLM experiments",
      "Responsible AI controls: credentials, budgets, concurrency, and uncertainty handling",
    ],
    responsibilities: [
      "Building AI-powered legal assistance alongside service management and appointment booking",
      "Implementing modular AI integration with structured response validation",
      "Applying agentic software engineering with Claude Code and Cursor under review/test gates",
      "Designing Responsible AI controls for credentials, token/cost limits, and policy checks",
    ],
    caseStudy: {
      productContext:
        "A legal services platform designed for a real legal business. It combines AI-powered assistance with structured information processing, service management, inquiry handling, and consultation booking — while keeping verified information separated from AI-generated hypotheses.",
      myRole:
        "Independent full-stack / AI engineering owner: architecture, LLM integration, agentic development workflow, evaluation harness, and Responsible AI controls. Status: Independent Project — In Development.",
      whatIBuilt: [
        "Platform foundations for services, inquiries, and appointment booking",
        "Modular AI integration layer with controlled mock and live execution modes",
        "Structured JSON responses validated with Zod schemas and assistant policies",
        "Synthetic AI benchmark scenarios and automated regression-oriented AI tests",
        "Secure credential handling, request/token/cost limits, and Redis-based budget tracking",
      ],
      technicalImplementation: [
        "Next.js / React / TypeScript frontend with Node.js backend services",
        "PostgreSQL for application data; Redis for caching and AI budget tracking",
        "YandexGPT 5.1 via an LLM gateway abstraction with mock-first development",
        "Zod schema validation and policy checks for AI outputs",
        "Playwright for automated testing; Claude Code and Cursor for agentic implementation",
        "Dockerized development workflow",
      ],
      challenges: [
        "First controlled live LLM experiment failed schema validation — investigated, fixed, and re-validated successfully on a second controlled live request",
        "Keeping uncertainty visible: AI hypotheses must not be presented as verified legal facts",
        "Preventing uncontrolled live API spend with request, token, cost, and concurrency limits",
      ],
      result:
        "In development. Confirmed evaluation artefacts include 18 synthetic benchmark scenarios and 2 controlled live LLM experiments. Legal correctness of all AI answers is not claimed as proven; AI output requires human consultation where appropriate.",
      sections: [
        {
          title: "AI Architecture",
          bullets: [
            "Modular AI integration behind an LLM gateway / provider abstraction",
            "Mock and live execution modes for safe development",
            "Structured JSON responses with Zod schema validation",
            "Assistant policies, uncertainty handling, and separation of verified information from AI-generated hypotheses",
            "Controlled execution rather than unconstrained free-form generation",
          ],
        },
        {
          title: "Agentic Software Engineering",
          bullets: [
            "Claude Code and Cursor for planning and implementation",
            "Specification-driven development with phases, acceptance criteria, and checkpoints",
            "AI-assisted debugging, refactoring, and documentation",
            "Code review and regression testing before accepting AI-generated changes",
          ],
        },
        {
          title: "AI Evaluation & Testing",
          bullets: [
            "18 synthetic AI benchmark scenarios",
            "Automated AI tests, mock testing, regression testing",
            "Schema validation and policy validation",
            "Controlled live experiments with latency, token usage, cost estimation, and failure analysis",
            "Engineering case study: live schema failure → investigation → fix → successful re-validation",
          ],
        },
        {
          title: "Responsible AI & Security",
          bullets: [
            "Secure API credential handling and explicit authorization for live AI execution",
            "Mock-first development and controlled live access",
            "Request, token, cost, and concurrency limits with Redis-based budget tracking",
            "AI safety policies, structured output validation, uncertainty handling, and human consultation requirements",
          ],
        },
      ],
      metrics: [
        {
          label: "Synthetic AI benchmarks",
          value: "18 scenarios",
          note: "Offline / synthetic — not all executed as live paid LLM calls",
        },
        {
          label: "Controlled live LLM experiments",
          value: "2",
          note: "Including one schema failure that was fixed and re-validated",
        },
        {
          label: "Response validation",
          value: "Zod + policies",
          note: "Structured JSON and assistant policy checks",
        },
        {
          label: "Runtime controls",
          value: "Request / token / cost limits",
          note: "Redis-backed budget tracking",
        },
      ],
    },
  },
  {
    id: "ml-binary-classifiers",
    name: "Generative & Discriminative Machine Learning Classifiers",
    year: "2025–2026",
    type: "academic",
    status: "Completed",
    featured: true,
    commercial: false,
    categories: ["Machine Learning", "AI", "Academic"],
    role: "Machine Learning · Academic Project · FIT VUT SUI",
    description:
      "Academic machine learning project exploring generative and discriminative approaches to binary classification — Gaussian probabilistic models and logistic regression implemented from scratch. Collaborative coursework with Evgeny Torbin.",
    stack: ["Python", "NumPy", "SciPy", "Jupyter", "Matplotlib"],
    collaborators: ["Evgeny Torbin"],
    githubUrl: "https://github.com/20dinara03/binary-classifiers-SUI-VUT-FIT",
    image: "/projects/ml-classifiers.jpg",
    imageAlt: "Binary classifier accuracy comparison chart cover",
    technicalHighlights: [
      "Accuracy improved from 75.0% baseline to 94.1% all-feature logistic regression (+19.1 pp)",
      "From-scratch generative Gaussian models and discriminative logistic regression",
    ],
    responsibilities: [
      "Discriminative classification and logistic regression implementation",
      "Notebook development, training/validation/test evaluation, and accuracy comparison",
    ],
    caseStudy: {
      productContext:
        "FIT VUT SUI coursework exploring generative vs discriminative binary classification on an academic dataset — prior probabilities, feature-based models, and evaluation across train/validation/test splits.",
      myRole:
        "Collaborative academic project with Evgeny Torbin. My contribution focused on discriminative classification, logistic regression implementation, and notebook development.",
      whatIBuilt: [
        "Discriminative logistic regression pipeline",
        "Training, validation, and test evaluation workflow",
        "Accuracy comparison and visualization across model variants",
      ],
      technicalImplementation: [
        "Python with NumPy / SciPy numerical computing",
        "Jupyter notebooks for experimentation",
        "Matplotlib visualizations for model comparison",
        "Gaussian generative classifiers and logistic regression from scratch",
      ],
      result:
        "Academic dataset evaluation (not production metrics): Baseline 75.0% → Generative 80.0% → Improved generative 84.7% → Logistic regression 85.3% → All-feature logistic regression 94.1% (+19.1 percentage points vs baseline).",
      metrics: [
        { label: "Baseline", value: "75.0%" },
        { label: "Generative classifier", value: "80.0%" },
        { label: "Improved generative", value: "84.7%" },
        { label: "Logistic regression", value: "85.3%" },
        {
          label: "All-feature logistic regression",
          value: "94.1%",
          note: "+19.1 pp vs baseline",
        },
      ],
      comparisonRows: [
        { label: "Baseline", values: { Accuracy: "75.0%" } },
        { label: "Generative", values: { Accuracy: "80.0%" } },
        { label: "Improved generative", values: { Accuracy: "84.7%" } },
        { label: "Logistic regression", values: { Accuracy: "85.3%" } },
        { label: "All-feature logistic", values: { Accuracy: "94.1%" } },
      ],
    },
  },
  {
    id: "neural-network-library",
    name: "Neural Network Library — Deep Learning Fundamentals",
    year: "2025–2026",
    type: "academic",
    status: "Completed",
    featured: true,
    commercial: false,
    categories: ["Machine Learning", "AI", "Academic"],
    role: "Machine Learning · Neural Networks · Academic Project",
    description:
      "Academic project exploring the building blocks of neural networks through a lightweight NumPy-based neural network library (SUI, FIT VUT). Several operations remain as assignment scaffolding / incomplete stubs — not presented as a finished production library.",
    stack: ["Python", "NumPy", "Neural Networks", "Gradient Descent"],
    githubUrl:
      "https://github.com/20dinara03/neural-network-library-SUI-VUT-FIT",
    image: "/projects/neural-network-library.jpg",
    imageAlt: "Neural network fundamentals abstract cover",
    technicalHighlights: [
      "NumPy-only tensor / autograd-style scaffolding for neural network study",
      "Focus on fundamentals: activations, losses, gradients, and training concepts",
    ],
    responsibilities: [
      "Explored tensor operations and neural network primitives in NumPy",
      "Studied activation functions (including ReLU), loss functions (MSE), and gradient concepts",
      "Worked with backpropagation ideas and stochastic gradient descent training concepts",
    ],
    caseStudy: {
      productContext:
        "SUI (FIT VUT) introductory neural networks assignment: implement a tiny NumPy-only library for building neural networks.",
      myRole:
        "Academic author exploring deep learning fundamentals through a from-scratch NumPy library.",
      whatIBuilt: [
        "Tensor scaffolding and library structure for NN experiments",
        "Study of linear/nonlinear models, ReLU, MSE, gradients, and SGD concepts",
      ],
      technicalImplementation: [
        "Python + NumPy only (no deep learning frameworks)",
        "Assignment structure covering sum/add/subtract/multiply, ReLU, dot product, and backward hooks",
      ],
      challenges: [
        "Published repository still contains NotImplementedError stubs for several operations — claimed scope is foundational exploration, not a fully completed library",
      ],
      result:
        "Academic learning project demonstrating neural network fundamentals. Incomplete operations are acknowledged rather than overstated.",
    },
  },
  {
    id: "freecell-search",
    name: "AI Search Algorithms — FreeCell Solver",
    year: "2025–2026",
    type: "academic",
    status: "Completed",
    featured: true,
    commercial: false,
    categories: ["AI", "Academic"],
    role: "Classical AI · Search Algorithms · Academic Project",
    description:
      "Academic artificial intelligence project implementing and evaluating classical state-space search algorithms for FreeCell puzzles. Collaborative coursework with Evgeny Torbin (GPL-3).",
    stack: [
      "C++17",
      "BFS",
      "DFS",
      "A*",
      "Heuristic Search",
      "Catch2",
      "Makefile",
    ],
    collaborators: ["Evgeny Torbin"],
    githubUrl:
      "https://github.com/20dinara03/freecell-search-algorithms-SUI-VUT-FIT",
    image: "/projects/freecell-search.jpg",
    imageAlt: "Search algorithm benchmark comparison cover",
    technicalHighlights: [
      "A* explored ~72.5% fewer states than BFS on the controlled local benchmark (seed 42)",
      "BFS / DFS / A* comparison of solution length, time, and explored states",
    ],
    responsibilities: [
      "BFS implementation and memory limit handling",
      "Development and finalization of the solution branch",
    ],
    caseStudy: {
      productContext:
        "FIT VUT SUI classical AI coursework: solve FreeCell-like state-space problems with BFS, depth-limited DFS, and A* under memory constraints.",
      myRole:
        "Collaborative academic project with Evgeny Torbin. My contribution: BFS implementation, memory limit handling, and solution-branch finalization. License: GPL-3.",
      whatIBuilt: [
        "Breadth-First Search with explored-state hashing and RSS memory limits",
        "Benchmarking support comparing solution length, execution time, and explored states",
      ],
      technicalImplementation: [
        "C++17 with Makefile build",
        "BFS, depth-limited DFS, and A* with heuristic evaluation",
        "Catch2-based testing",
      ],
      result:
        "Controlled local benchmark (seed 42, 5 tasks): BFS 5/5 solved, avg length 2.0, 7.7 ms, 1772 states; DFS 5/5, avg length 16.4, 40 ms, 20585 states; A* 5/5, avg length 2.2, 2.7 ms, 487 states. 100% solve rate applies only to these five controlled tasks — not a universal FreeCell guarantee.",
      comparisonRows: [
        {
          label: "BFS",
          values: {
            Solved: "5/5",
            "Avg length": 2.0,
            "Time (ms)": 7.7,
            Explored: 1772,
          },
        },
        {
          label: "DFS",
          values: {
            Solved: "5/5",
            "Avg length": 16.4,
            "Time (ms)": 40,
            Explored: 20585,
          },
        },
        {
          label: "A*",
          values: {
            Solved: "5/5",
            "Avg length": 2.2,
            "Time (ms)": 2.7,
            Explored: 487,
          },
        },
      ],
      metrics: [
        {
          label: "A* vs BFS explored states",
          value: "~72.5% fewer",
          note: "Controlled local benchmark, seed 42",
        },
      ],
    },
  },
  {
    id: "document-analysis",
    name: "AI-Powered Document Analysis & Information Extraction",
    year: "2025–2026",
    type: "academic",
    status: "Completed",
    featured: true,
    commercial: false,
    categories: ["Computer Vision", "AI", "Academic"],
    role: "Document Intelligence · Computer Vision · Multimodal AI · Collaborative Academic Project",
    description:
      "Collaborative academic project on scanned table-of-contents extraction with geometrical positions — combining OCR, multimodal models, structured JSON extraction, and evaluation metrics (CER, F1, mIoU). I contributed to development; authorship is shared.",
    stack: [
      "Python",
      "OCR",
      "GPT",
      "Florence",
      "Qwen",
      "OpenCV",
      "NumPy",
      "Pillow",
      "Structured JSON",
    ],
    image: "/projects/document-analysis.jpg",
    imageAlt: "Document intelligence and OCR abstract cover",
    technicalHighlights: [
      "OCR + multimodal extraction into structured JSON with geometric positions",
      "Evaluation via CER, F1-score, bounding-box mIoU, and structural accuracy",
    ],
    responsibilities: [
      "Contributed to collaborative development of document analysis and evaluation workflows",
      "Worked with OCR alignment, visualization, and model-output evaluation tooling",
    ],
    caseStudy: {
      productContext:
        "Academic document-intelligence project extracting structured table-of-contents data from scanned documents, including geometrical positions and hierarchical chapter structure.",
      myRole:
        "Collaborative contributor — helped with development. Not claimed as sole author of the full system.",
      whatIBuilt: [
        "Contributed to OCR/annotation matching and evaluation-oriented workflows",
        "Supported visualization and structured extraction experimentation",
      ],
      technicalImplementation: [
        "Python tooling with OpenCV, NumPy, and Pillow",
        "OCR pipelines and multimodal model experiments (GPT / Florence / Qwen)",
        "Structured JSON ground-truth matching and evaluation (CER, F1, mIoU)",
      ],
      result:
        "Collaborative academic document-intelligence work. Public source repository is not linked here. Metrics and model results belong to the shared project context and are not presented as sole personal production achievements.",
    },
  },
  {
    id: "smart-greenhouse",
    name: "Smart Greenhouse — IoT & MCP Integration",
    year: "2025–2026",
    type: "academic",
    status: "Completed",
    featured: true,
    commercial: false,
    categories: ["Mobile & IoT", "AI", "Full-Stack", "Academic"],
    role: "IoT · Mobile Development · AI Integration · MCP · Master's Thesis",
    description:
      "Master's thesis IoT system: Flutter mobile app, Node.js REST backend, and ESP32 firmware for monitoring and controlling a smart greenhouse — extended with a custom Model Context Protocol (MCP) server and Maestro end-to-end mobile testing.",
    stack: [
      "Flutter",
      "Dart",
      "Node.js",
      "REST API",
      "Firebase",
      "IoT",
      "Custom MCP Server",
      "Claude Code",
      "Cursor",
      "Maestro",
    ],
    githubUrl:
      "https://github.com/20dinara03/smart-greenhouse-mobile-THE-VUT-FIT",
    secondaryUrl:
      "https://github.com/20dinara03/smart-greenhouse-backend-THE-VUT-FIT",
    secondaryUrlLabel: "Backend API",
    aiAssistedDevelopment: true,
    image: "/projects/smart-greenhouse.jpg",
    imageAlt: "Smart greenhouse IoT and MCP abstract cover",
    technicalHighlights: [
      "Custom MCP server for Smart Greenhouse system integration with AI tooling",
      "Maestro automated end-to-end mobile testing alongside AI-assisted development",
    ],
    responsibilities: [
      "Developed a Flutter mobile application for monitoring and controlling greenhouse devices via backend integrations",
      "Developed a custom Model Context Protocol (MCP) server for the Smart Greenhouse system",
      "Applied AI-assisted software development workflows with Claude Code and Cursor",
      "Implemented automated end-to-end mobile application testing using Maestro",
    ],
    caseStudy: {
      productContext:
        "Master's thesis (THE, FIT VUT): end-to-end IoT greenhouse with real-time sensing, actuator control, automation thresholds, event history, and push notifications — later extended with MCP-based AI tooling integration.",
      myRole:
        "Thesis author for the mobile/IoT system; also developed a custom MCP server and Maestro E2E coverage. Specific MCP tool schemas are not enumerated here without a separate publishable server dump.",
      whatIBuilt: [
        "Flutter app: dashboard, manual controls, automation settings, event log, FCM notifications",
        "Integration with Node.js REST backend and ESP32 firmware ecosystem",
        "Custom MCP server for AI-assisted interaction with the greenhouse system",
        "Maestro end-to-end mobile testing workflows",
      ],
      technicalImplementation: [
        "Flutter / Dart mobile client",
        "Node.js REST API backend",
        "Firebase Cloud Messaging",
        "Custom MCP server + Claude Code / Cursor agentic workflows",
        "Maestro for automated mobile E2E testing",
      ],
      result:
        "Completed thesis system with IoT monitoring/control plus MCP and Maestro enhancements for AI-assisted engineering and mobile quality assurance.",
    },
  },
];
