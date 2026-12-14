import type { CaseStudy, Project, ProjectCategory } from "@/types/project";
import { aiFeaturedProjects } from "./aiProjects";

/**
 * Commercial + portfolio projects. AI featured projects live in aiProjects.ts.
 * No private repository URLs are published.
 */
export const FEATURED_ORDER = [
  "spinny",
  "cantexniki",
  "quake-weather",
  "ai-legal-platform",
] as const;

export const PROJECT_FILTERS = [
  "All",
  "Frontend",
  "Full-Stack",
  "Backend",
  "AI & Machine Learning",
  "Academic",
  "Mobile & IoT",
  "E-commerce",
  "AI",
  "Machine Learning",
  "Generative AI",
  "Computer Vision",
] as const;

/** Categories matched by the composite "AI & Machine Learning" filter */
export const AI_ML_FILTER_CATEGORIES: ProjectCategory[] = [
  "AI",
  "Machine Learning",
  "Generative AI",
  "Computer Vision",
];


export const projects: Project[] = [
  ...aiFeaturedProjects,
  {
    id: "quake-weather",
    name: "Quake Weather — Earthquake & Weather Dashboard",
    year: "2025",
    type: "academic",
    status: "Completed",
    featured: true,
    commercial: false,
    categories: ["Frontend", "Full-Stack", "Academic"],
    role: "University Team Project · FIT VUT WAP · Frontend contributor",
    description:
      "Interactive React and TypeScript dashboard integrating earthquake and weather data, interactive maps, and personalized location management — developed as part of a four-person university team at Brno University of Technology (WAP).",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Zustand",
      "React Router",
      "Axios",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "SCSS Modules",
      "React Hook Form",
      "Zod",
      "Leaflet",
      "Rust",
      "PostgreSQL",
      "Docker",
    ],
    githubUrl: "https://github.com/20dinara03/quake-weather-WAP-VUT-FIT",
    collaborators: ["University team — 4 developers"],
    technicalHighlights: [
      "Favorites / location management CRUD UI with reusable components and modals",
      "University team stack: React + TypeScript frontend with Rust/PostgreSQL backend",
    ],
    responsibilities: [
      "Implemented the initial Favorites and location management interface",
      "Developed CRUD functionality for adding, editing, and deleting favorite locations",
      "Created reusable React components, location cards, buttons, and modal dialogs",
      "Implemented component styling using SCSS Modules",
      "Extended location cards with earthquake data",
      "Contributed through GitHub feature branches and pull requests in a four-person team",
    ],
    caseStudy: {
      productContext:
        "Quake Weather is a web application developed during the Web Application Development (WAP) course at FIT VUT. It combines earthquake data from USGS, weather information, interactive geographic visualization, and user-managed locations within a single application. The frontend uses React, TypeScript, Zustand, Vite, and a shared component library; the backend is implemented using Rust and PostgreSQL by the team.",
      myRole:
        "Frontend contributor in a four-person university team. Confirmed personal work focused on the initial Favorites / location management CRUD UI, reusable components, modals, SCSS Modules, and showing earthquake data on location cards — not sole ownership of architecture, map, weather dashboard, auth, or Rust backend.",
      whatIBuilt: [
        "Initial Favorites and location management interface",
        "CRUD for adding, editing, and deleting favorite locations",
        "Reusable React components, location cards, buttons, and modal dialogs",
        "SCSS Modules styling for those components",
        "Earthquake data displayed on location cards",
      ],
      technicalImplementation: [
        "Frontend (team): React 19, TypeScript, Vite, Zustand, React Router, Axios, Tailwind CSS, shadcn/ui, Radix UI, SCSS Modules, React Hook Form, Zod, Leaflet / React Leaflet, React Virtuoso",
        "Backend (team): Rust, Axum, PostgreSQL, SQLx, REST APIs, JWT",
        "Infrastructure (team): Docker, Docker Compose, Nginx, Git, GitHub",
      ],
      sections: [
        {
          title: "Application features (team product)",
          bullets: [
            "Interactive earthquake map",
            "USGS earthquake data integration",
            "Weather dashboard",
            "Personalized location management",
            "Location CRUD operations",
            "Authentication and protected routes",
            "Geographic filtering",
            "Shared UI component library",
            "Global state management",
            "Responsive layout",
            "External API integration",
            "Virtualized earthquake event lists",
          ],
        },
      ],
      result:
        "Completed university team project. Public GitHub repository available. Live demo is not linked from this portfolio.",
    },
  },
  {
    id: "geospatial-platform",
    name: "Geospatial Data Management & Processing Platform",
    year: "2023–2024",
    type: "personal",
    status: "Completed",
    featured: false,
    commercial: false,
    categories: ["Backend", "Full-Stack"],
    role: "Backend / Data Processing / Geospatial Systems · Meridian LLC",
    description:
      "Geospatial data management platform for importing, validating, transforming, and managing data from field surveys and drone imagery — built with Java, Spring Boot, Python, PostgreSQL, and PostGIS.",
    stack: [
      "Java",
      "Spring Boot",
      "Python",
      "PostgreSQL",
      "PostGIS",
      "Hibernate",
      "REST API",
      "Docker",
    ],
    image: "/projects/geospatial-platform.jpg",
    imageAlt: "Geospatial data management platform abstract cover",
    responsibilities: [
      "Built backend services and REST APIs using Java and Spring Boot for geospatial data management",
      "Implemented geospatial data import, validation, and coordinate system transformations",
      "Developed Python-based data processing and automation workflows for survey and drone imagery data",
      "Managed spatial data storage and querying with PostgreSQL and PostGIS",
      "Integrated with map-based visualization interfaces",
    ],
    technicalHighlights: [
      "Java/Spring Boot REST backends for geospatial import and management",
      "PostGIS storage with Python validation and coordinate transformation workflows",
    ],
    caseStudy: {
      productContext:
        "A geospatial data platform for importing, validating, transforming, and managing survey and drone imagery data, developed during backend work at Meridian LLC.",
      myRole:
        "Junior Backend Developer contributing to geospatial services, data processing pipelines, and spatial database workflows.",
      whatIBuilt: [
        "Backend services for geospatial data import and management",
        "Validation, coordinate transformation, and automation workflows in Python",
        "Spatial storage and query patterns with PostgreSQL and PostGIS",
        "REST APIs for accessing surveying results",
      ],
      technicalImplementation: [
        "Java, Spring Boot, Hibernate, and REST APIs",
        "Python processing for validation and transformations",
        "PostgreSQL + PostGIS spatial storage",
        "Docker-based development workflows with JUnit testing",
      ],
      result:
        "Completed backend and data-processing work for geospatial survey workflows at Meridian LLC (September 2023 – May 2024).",
    },
  },
  {
    id: "moonera",
    name: "Moonera Habitat",
    year: "2025–2026",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "E-commerce"],
    role: "Frontend Developer · Premium Furniture Catalog",
    description:
      "Premium furniture catalog in development — responsive category and product pages, interior/editorial sections and API-driven content based on high-fidelity designs.",
    stack: ["Next.js", "React", "TypeScript", "REST API", "SCSS"],
    image: "/projects/moonera.jpg",
    imageAlt: "Moonera Habitat brand site homepage",
    liveUrl: "https://moonera.webstead.ru",
    responsibilities: [
      "Primary frontend author (100+ commits) on Next.js 16 App Router storefront",
      "Category and product flows consuming CMS / store REST APIs",
      "Interior and editorial sections aligned with high-fidelity designs",
      "Contact and lead forms; gallery-style product presentation",
      "i18n text export tooling and responsive layout polish",
    ],
    caseStudy: {
      productContext:
        "Moonera Habitat is a premium furniture catalog with category and product pages, interior/editorial storytelling and API-driven content — currently in development from high-fidelity designs.",
      myRole:
        "Frontend developer and primary Git author implementing the Next.js storefront from design layouts. Staging on moonera.webstead.ru; production deploy not yet published.",
      whatIBuilt: [
        "Next.js 16 App Router site structure with SCSS architecture",
        "Responsive category listing and product detail page flows from API data",
        "Interior and editorial brand sections",
        "Contact and lead capture forms",
        "Gallery-style product and brand presentation",
      ],
      technicalImplementation: [
        "Next.js 16 App Router with React 19 and TypeScript",
        "SCSS component styles with responsive layouts",
        "REST / CMS API integration for catalog content",
        "Form components for contact and lead capture",
      ],
      result:
        "Staging build in active development — core catalog and product pages implemented; client iteration ongoing.",
    },
  },
  {
    id: "cantexniki",
    name: "Cantexniki",
    year: "2025–2026",
    type: "commercial",
    status: "Live",
    featured: true,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "E-commerce"],
    role: "Commercial E-commerce Platform · Frontend Developer",
    description:
      "Commercial e-commerce platform focused on product catalog development, product filtering, shopping-cart functionality, Redux Toolkit state management, REST API integration, and responsive desktop and mobile UX.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Redux Toolkit",
      "REST API",
      "Swiper",
    ],
    image: "/projects/cantexniki.jpg",
    imageAlt: "Cantexniki e-commerce homepage",
    liveUrl: "https://cantexniki.ru",
    responsibilities: [
      "Built catalog navigation, filtering, and mobile filter overlays for product discovery",
      "Implemented shopping-cart state and checkout UX with Redux Toolkit",
      "Integrated REST APIs for catalog, checkout, and delivery options",
      "Delivered responsive commerce layouts from Figma across desktop and mobile",
    ],
    technicalHighlights: [
      "Product catalog, filtering, and shopping-cart UX",
      "Redux Toolkit state management with REST API-backed commerce flows",
    ],
    caseStudy: {
      productContext:
        "Cantexniki is a live e-commerce platform for plumbing and bathroom products: product catalog, filtering, shopping cart, checkout and lead capture.",
      myRole:
        "Frontend developer and primary Git author on the React/Next.js storefront — catalog UX, cart/checkout behaviour, Redux Toolkit state and REST API-backed commerce flows.",
      whatIBuilt: [
        "Product catalog mega menu, filters, promo tiles and mobile filter sheet",
        "Shopping cart UX, checkout sticky summary, payment options and CDEK wiring",
        "Order confirmation redirects and commerce flow polish",
        "Homepage/hero and catalog layout alignment with Figma",
        "Responsive interfaces across desktop and mobile devices",
      ],
      technicalImplementation: [
        "Next.js 15 with React 19 and TypeScript (152+ TSX modules)",
        "Redux Toolkit + react-redux for cart and preferences",
        "REST API integration for catalog, checkout and delivery",
        "Framer Motion and Swiper for product presentation",
        "Phone input components for lead and contact forms",
      ],
      challenges: [
        "Keeping checkout sticky aside and payment controls stable while scrolling",
        "Portal-based mobile catalog filters that open above page content without scroll conflicts",
      ],
      result: "Live production e-commerce site at cantexniki.ru.",
    },
  },
  {
    id: "poseidon-doors",
    name: "Poseidon Doors",
    year: "2025–2026",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "E-commerce"],
    role: "Frontend Developer · E-commerce",
    description: "Door manufacturer storefront (Poseidon Doors) — WooCommerce catalog, product configurator, 3D door viewer, cart, and checkout. Primary frontend contributor.",
    stack: [
      "WordPress",
      "WooCommerce",
      "PHP",
      "JavaScript",
      "3D / WebGL",
      "AJAX",
    ],
    image: "/projects/poseidon-doors.jpg",
    imageAlt: "Poseidon Doors storefront homepage",
    liveUrl: "https://poseidondoors.ru",
    responsibilities: [
      "Primary Git author (280+ commits) on the commercial storefront theme and commerce UX",
      "Product page configurator, related products, stock display, and cart line logic",
      "3D door gallery viewer (model-3d / .glb) with colour swatches and modal viewer",
      "Cart and checkout rebuild from Figma; AJAX catalog pagination",
    ],
    caseStudy: {
      productContext: "Poseidon Doors (formerly Dvernoyton) is a live door-manufacturer e-commerce site: catalog, product configuration, 3D preview, cart, and checkout on WordPress / WooCommerce.",
      myRole: "Frontend developer and primary Git author on the theme and storefront UX — product pages, 3D viewer, cart/checkout, and catalog behaviour. Collaborated with others on CI/deploy and infrastructure.",
      whatIBuilt: [
        "Product configurator and pricing UI (including dobor/nalichniki cart sections)",
        "3D product gallery and modal viewer with colour materials",
        "Cart and checkout pages rebuilt from Figma",
        "AJAX catalog pagination without full page reloads",
        "Contact/requisites updates for the poseidondoors.ru brand migration",
      ],
      technicalImplementation: [
        "Custom WordPress theme on WooCommerce",
        "JavaScript/AJAX for catalog pagination and interactive product UI",
        "3D model loading (.glb) with material/colour switching in a modal viewer",
        "Checkout and cart templates integrated with WooCommerce flows",
      ],
      challenges: ["Proxying .glb models through WordPress to avoid S3 CORS issues in the 3D viewer", "Keeping configurator and cart pricing consistent for add-on parts (dobor/nalichniki)"],
      result: "Live production storefront at poseidondoors.ru after brand migration from dvernoyton.com.",
    },
  },
  {
    id: "paradim",
    name: "Paradim",
    year: "2025–2026",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Architecture & Construction",
    description:
      "Architecture and construction website with project gallery, geography map, motion-driven sections, and validated inquiry forms. Staging build in active development.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Framer Motion",
      "React Hook Form",
      "Lenis",
    ],
    image: "/projects/paradim.jpg",
    imageAlt: "Paradim architecture landing",
    liveUrl: "https://paradim.webstead.ru",
    responsibilities: [
      "Implemented Next.js site structure with portfolio gallery and geography map UI",
      "Built Lenis smooth scroll and Framer Motion section interactions",
      "Developed validated inquiry forms with React Hook Form and phone inputs",
      "Polished trackpad scroll behaviour and responsive layout details",
    ],
    technicalHighlights: [
      "Lenis smooth scroll with trackpad jank fixes",
      "Validated inquiry forms with React Hook Form",
    ],
  },
  {
    id: "goodhouse",
    name: "Good House",
    year: "2026",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Site migration",
    description: "Construction company site migrated from Tilda to React + Vite + TypeScript — project catalog, blog, legal pages, and responsive layouts. Active development.",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "React Router",
    ],
    image: "/projects/goodhouse.jpg",
    imageAlt: "Good House construction site homepage",
    liveUrl: "https://goodhouse.webstead.ru",
    responsibilities: [
      "Migrated project, blog, and legal pages from Tilda export into React components",
      "Project gallery lightbox and project-card navigation",
      "Mobile layout fixes and brand typography/colour updates",
      "Worked alongside CI/Docker setup for staging on goodhouse.webstead.ru",
    ],
  },
  {
    id: "konstanta",
    name: "Konstanta Stroy",
    year: "2026",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Corporate WordPress",
    description: "Construction company WordPress site — custom theme for completed and project houses, portfolios, and request forms integrated with Webstead forms API.",
    stack: [
      "WordPress",
      "PHP",
      "JavaScript",
      "Docker",
    ],
    image: "/projects/konstanta.jpg",
    imageAlt: "Konstanta Stroy homepage",
    liveUrl: "https://konstantas.ru",
    responsibilities: ["Primary theme contributor (70+ commits) on custom WordPress content types and catalogs", "Request forms wired to the Webstead forms API", "Catalog ordering and house/project presentation in the custom admin section"],
  },
  {
    id: "velesstroy",
    name: "Velesstroy Career",
    year: "2025",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Corporate portal",
    description: "Career portal for an engineering & construction company — bilingual RU/EN, vacancies, and candidate flows.",
    stack: [
      "WordPress",
      "PHP",
      "Potok",
      "Bitrix",
    ],
    image: "/projects/velesstroy.jpg",
    imageAlt: "Velesstroy career portal",
    liveUrl: "https://career.velesstroy.com",
    liveUrlLabel: "RU site",
    secondaryUrl: "https://en.career.velesstroy.com/",
    secondaryUrlLabel: "EN site",
    responsibilities: ["Bilingual delivery: Russian and English career portal versions", "Potok ATS and Bitrix integrations for applications and CRM flows", "Content-heavy corporate UI for vacancies and employer presentation"],
  },
  {
    id: "interbuilding",
    name: "Interbuilding",
    year: "2025",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Commercial Website",
    description:
      "Commercial interior-design website with account functionality, multi-step business briefs, portfolio presentation, and a separate promo landing for lead generation.",
    stack: ["WordPress", "PHP", "JavaScript", "Accounts", "Forms"],
    image: "/projects/interbuilding.jpg",
    imageAlt: "Interbuilding main site",
    liveUrl: "https://interbuilding.ru",
    liveUrlLabel: "Main site",
    secondaryUrl: "https://promo.interbuilding.ru/",
    secondaryUrlLabel: "Promo landing",
    responsibilities: [
      "Built services, portfolio, multi-step brief, and contact flows on the main site",
      "Integrated user accounts and messaging into the production website",
      "Delivered a separate promo landing for fixed-price renovation campaigns",
    ],
    technicalHighlights: [
      "User accounts and messaging on a live commercial site",
      "Multi-step brief and lead-generation flows",
    ],
  },
  {
    id: "spinny",
    name: "Spinny",
    year: "2025–2026",
    type: "commercial",
    status: "Live",
    featured: true,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "Full-Stack"],
    role: "Commercial SaaS Web Application · Frontend Developer",
    description:
      "Commercial SaaS frontend development for interactive marketing widgets — authentication interfaces, interactive dashboards, CRUD operations, statistics and tariff management, complex forms and validation, reusable UI components, drag-and-drop editing, and REST API integration in a maintainable frontend architecture.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "REST API",
      "React Hook Form",
      "Yup",
      "JWT",
    ],
    image: "/projects/spinny.jpg",
    imageAlt: "Spinny marketing site homepage",
    liveUrl: "https://spinny.ru",
    liveUrlLabel: "Marketing site",
    secondaryUrl: "https://lk.spinny.ru/",
    secondaryUrlLabel: "Dashboard",
    responsibilities: [
      "Built JWT-authenticated dashboard flows with REST API integration, loading, toast, and error states",
      "Implemented widget CRUD: design, sectors, win probabilities, CRM integrations, and install",
      "Developed drag-and-drop sector builder (@dnd-kit) with React Hook Form + Yup validation",
      "Added statistics views and tariff/plan management UX in the customer dashboard",
    ],
    technicalHighlights: [
      "Commercial SaaS dashboards with authentication, CRUD, and REST API integration",
      "Complex forms, validation, drag-and-drop editing, statistics, and tariff management UX",
    ],
    caseStudy: {
      productContext:
        "Spinny is a production SaaS web application for interactive spin-wheel marketing widgets. The customer dashboard (lk.spinny.ru) provides authentication, dashboard functionality, widget CRUD, sector editing, statistics, CRM integrations and tariff management.",
      myRole:
        "Frontend developer on the customer dashboard and widget frontend — authentication-related flows, dashboard UI, API integration, complex forms and editor features. Work shared with other contributors; my commits focus on editor UX, auth safety, widget behaviour and analytics.",
      whatIBuilt: [
        "Authenticated dashboard and wheel editor pages: design, sectors, integrations and install flow",
        "CRUD operations for widgets and sectors with reusable UI components",
        "Sector win-chance logic, redistribution warnings and colour persistence",
        "JWT / unauthenticated safety around wheel data fetching in the App Router",
        "Drag-and-drop sector builder with @dnd-kit",
        "React Hook Form + Yup validation across complex editor forms",
        "Statistics, tariff management UX, exit-intent lead capture and Yandex Metrika goals",
      ],
      technicalImplementation: [
        "Next.js App Router with React 19 and TypeScript",
        "Axios REST client with JWT auth (jose) and toast/skeleton feedback",
        "React Hook Form + Yup / @hookform/resolvers for validated multi-step forms",
        "@dnd-kit for sortable sector editing",
        "UMD widget build pipeline (Rollup) for embeddable wheel scripts",
      ],
      challenges: [
        "Keeping sector win probabilities consistent (sum to 100%) while editing colours and order",
        "Preventing crashes when unauthenticated users hit wheel data paths in RSC",
      ],
      result:
        "Live production marketing site and customer dashboard used by Spinny customers.",
    },
  },
  {
    id: "doors-russia",
    name: "DOORS RUSSIA",
    year: "2025–2026",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "E-commerce"],
    role: "Frontend Developer · E-commerce SPA",
    description: "Door-manufacturer catalog SPA with product configurator, filters, pagination, cart context, and checkout flows. React + Vite + TypeScript; staging build in active development.",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "React Router",
      "REST APIs",
      "Context API",
    ],
    image: "/projects/doors-russia.jpg",
    imageAlt: "DOORS RUSSIA storefront catalog",
    liveUrl: "https://doors-russia.webstead.ru",
    responsibilities: [
      "Primary frontend author — catalog filters, sorting, pagination, and product pages",
      "Product door configurator (colours, opening types, fittings) with matchable options",
      "Cart context, header cart UI, and checkout recommendation cards",
      "REST API integration for catalog media and product data; form webhooks via Webstead forms",
    ],
    caseStudy: {
      productContext: "DOORS RUSSIA is a door-manufacturer catalog and ordering SPA covering collections, filtering, product configuration, cart, and checkout-oriented flows.",
      myRole: "Frontend developer and primary Git author building the SPA architecture, catalog, configurator, and cart UI. Staging build; still iterating with the client.",
      whatIBuilt: [
        "Catalog filters, sorting, and pagination against backend product data",
        "Product door configurator with colours, opening types, and fittings",
        "Cart context, header cart, and checkout recommendation cards",
        "REST API client for catalog and product media",
        "Site forms submitted via Webstead forms webhook",
      ],
      technicalImplementation: [
        "React 19 + Vite + TypeScript SPA",
        "React Router for catalog, product, cart, and content pages",
        "React Context for cart state",
        "REST API modules under src/api",
        "Responsive layouts matched to Figma across desktop and mobile",
      ],
      challenges: ["Configurator options that stay consistent with backend availability (matchable-only choices)", "Aligning catalog filter UX with a related WordPress storefront while keeping a React SPA architecture"],
      result: "Staging build in active development — catalog, configurator, and cart flows implemented; client iteration ongoing.",
    },
  },
  {
    id: "abpetrov",
    name: "AB Petrov Architecture",
    year: "2026",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Corporate site",
    description: "Architecture bureau site rebuilt in Next.js from a Tilda design — CMS-driven projects, forms with phone validation, video, careers, and contacts. Primary frontend author.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Sass",
      "CMS API",
    ],
    image: "/projects/abpetrov.jpg",
    imageAlt: "AB Petrov Architecture homepage",
    liveUrl: "https://abpetrov.webstead.ru",
    responsibilities: [
      "Primary frontend author — Next.js App Router pages (projects, about, video, careers, contacts)",
      "Connected project pages to the portfolio CMS API",
      "Phone fields with country flag, mask, and validation; Webstead forms submission",
      "CMS photo-variant crossfade and motion aligned with the original Tilda layout",
    ],
  },
  {
    id: "st-doors",
    name: "ST-Doors",
    year: "2025–2026",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "E-commerce"],
    role: "Frontend Developer · CMS / storefront",
    description: "Specialized doors storefront on Joomla — migration/maintenance, Projects section with category filters, photo bank grid, and contacts updates. Active development.",
    stack: [
      "Joomla",
      "PHP",
      "JavaScript",
      "CSS",
      "Docker",
    ],
    image: "/projects/st-doors.jpg",
    imageAlt: "ST-Doors catalog homepage",
    liveUrl: "https://st-doors.webstead.ru/",
    responsibilities: [
      "Primary frontend author on theme and projects UX (80+ commits)",
      "Projects listing with category filters without full page reload",
      "Photo bank grid layout fixes and header scroll behaviour",
      "Contacts and company requisites updates; Docker/CI staging deploys",
    ],
  },
  {
    id: "lauhtin",
    name: "Lauhtin",
    year: "2026",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Landing",
    description: "Marketing landing with HTML/CSS/JS — request cards, FAQ motion, form controls, and Docker/nginx staging deploy.",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Docker",
      "Nginx",
    ],
    image: "/projects/lauhtin.jpg",
    imageAlt: "Lauhtin landing homepage",
    liveUrl: "https://lauhtin.webstead.ru",
    responsibilities: ["Primary frontend author — hover interactions, FAQ motion, and form control polish", "Request-card hover photography using img tags for reliable loading", "Nginx, Docker Compose, and GitLab CI staging setup for lauhtin.webstead.ru"],
  },
  {
    id: "bc-sites",
    name: "Kuptsov · Business-center sites",
    year: "2025",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Main site + generator",
    description: "Main Kuptsov Realty site plus a Handlebars template generator shipping dozens of business-center promo landings.",
    stack: [
      "Node.js",
      "Handlebars",
      "SCSS",
      "Static gen",
    ],
    image: "/projects/kuptsov.jpg",
    imageAlt: "Kuptsov Realty main site",
    liveUrl: "https://kuptsovwrealty.ru",
    liveUrlLabel: "Main site",
    secondaryUrl: "https://bc-h2o.ru/",
    secondaryUrlLabel: "Example BC site",
    responsibilities: ["Main agency site with property presentation and lead flows", "Node + Handlebars generator for many similar BC promo sites", "Form-sending logic and Safari/iOS scrolling fixes across generated templates"],
  },
  {
    id: "etrans",
    name: "Etrans",
    year: "2025",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Logistics platform",
    description: "International logistics site with geo IP routing, delivery calculator, and personal account entry.",
    stack: [
      "WordPress",
      "PHP",
      "Geo IP",
      "Swiper",
    ],
    image: "/projects/etrans.jpg",
    imageAlt: "Etrans logistics homepage",
    liveUrl: "https://etrans.info/",
    liveUrlLabel: "RU / CIS",
    secondaryUrl: "https://etrans.me/",
    secondaryUrlLabel: "International",
    responsibilities: ["Geo IP routing: Russia/CIS → etrans.info; other countries → etrans.me", "Custom WordPress theme with service carousels and contact flows", "Personal account entry and delivery-calculation CTA"],
  },
  {
    id: "daikin",
    name: "Daikin Climate",
    year: "2025",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "E-commerce"],
    role: "Frontend Developer · E-commerce",
    description: "Official Daikin dealer storefront — catalog, promos, installation services, and cart.",
    stack: ["WordPress", "PHP", "E-commerce"],
    image: "/projects/daikin.jpg",
    imageAlt: "Daikin Climate homepage",
    liveUrl: "https://daikin-climate.com",
  },
  {
    id: "aura",
    name: "Aura Project",
    year: "2025",
    type: "commercial",
    status: "In Development",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend"],
    role: "Frontend Developer · Luxury brand",
    description: "Architecture bureau site for luxury real estate — mission, process, portfolio, and contact flows. Staging preview.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/projects/aura.jpg",
    imageAlt: "Aura Project homepage",
    liveUrl: "https://auraproject.webstead.ru/",
  },
  {
    id: "vector",
    name: "Vektor",
    year: "2025",
    type: "commercial",
    status: "Live",
    featured: false,
    commercial: true,
    aiAssistedDevelopment: true,
    categories: ["Frontend", "E-commerce"],
    role: "Frontend Developer · E-commerce",
    description: "Moisture-resistant doors storefront — catalog, online configurator, gallery, and cart.",
    stack: ["WordPress", "PHP", "Docker"],
    image: "/projects/vektor.jpg",
    imageAlt: "Vektor doors storefront",
    liveUrl: "https://vlagostoykie-dveri.ru/",
  },
];

export function getFeaturedProjects(): Project[] {
  return FEATURED_ORDER.map((id) => projects.find((p) => p.id === id)).filter(
    (project): project is Project => Boolean(project && project.featured),
  );
}

export function getMoreCommercialProjects(): Project[] {
  return projects.filter((p) => !p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.id === slug);
}

/** All portfolio projects get a detail page at /projects/[slug] */
export function getCommercialProjects(): Project[] {
  return projects;
}

/** @deprecated use getCommercialProjects — kept for compatibility */
export function getCaseStudyProjects(): Project[] {
  return getCommercialProjects();
}

/** Prefer authored caseStudy; otherwise build a detail view from project fields. */
export function resolveCaseStudy(project: Project): CaseStudy {
  if (project.caseStudy) return project.caseStudy;

  const whatIBuilt =
    project.responsibilities && project.responsibilities.length > 0
      ? project.responsibilities
      : project.technicalHighlights && project.technicalHighlights.length > 0
        ? project.technicalHighlights
        : [project.description];

  const technicalImplementation = project.stack.map(
    (tech) => `${tech} used in this commercial project`,
  );

  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "";

  const resultByStatus: Record<string, string> = {
    Live: host
      ? `Live production project at ${host}.`
      : "Live production project.",
    Completed: "Completed commercial delivery.",
    "In Development":
      "Staging / in development — not all functionality is production-final yet.",
    Planned:
      "Planned project — described functionality is intended work, not a completed delivery.",
    Private: "Private / internal commercial project.",
  };

  return {
    productContext: project.description,
    myRole: `${project.role} on a WebStead commercial client project.`,
    whatIBuilt,
    technicalImplementation,
    result: resultByStatus[project.status] ?? project.status,
  };
}
