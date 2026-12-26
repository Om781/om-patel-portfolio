// =====================================================================
// Single source of truth for all portfolio content.
// Edit here to update the site — every section reads from this file.
// Positioning: Senior Software Engineer (backend), open to relocation.
// Employer names, titles and dates match the company reference letters —
// keep them identical to the resume and LinkedIn (background checks compare).
// =====================================================================

const BASE = import.meta.env.BASE_URL; // "/om-patel-portfolio/"

export const profile = {
  name: "Om Patel",
  handle: "om.patel",
  role: "Senior Software Engineer",
  roleWords: ["Senior Software", "Engineer"], // hero headline, two lines
  descriptor: "Java · Spring Boot · Microservices · AWS",
  rotating: [
    "Backend Systems",
    "Cloud & DevOps",
    "Secure APIs",
    "Microservices",
    "Distributed Systems"
  ],
  tagline:
    "I build Java and Spring Boot microservices on AWS, from design to production. I've shipped five enterprise products, built secure access with Keycloak and OAuth2, and mentor junior developers.",
  yearsExperience: "4+",
  location: "Ahmedabad, India · open to relocation",
  status: "Open to full-time roles · relocation",
  availability: "Full-time · open to relocation",
  resume: BASE + "resume.pdf",
  resumeFileName: "Om_Patel_Senior_Software_Engineer.pdf",
  photo: BASE + "om-patel.jpg",
  email: "reach.ompatel@gmail.com",
  phone: "+91 6354307757",
  fingerprintId: "OP-SWE-2022"
};

export const socials = {
  github: "https://github.com/Om781",
  linkedin: "https://www.linkedin.com/in/ompatel-swe/",
  email: "mailto:reach.ompatel@gmail.com"
};

// Domains shipped in — shows range, not a single niche
export const domains = [
  "Manufacturing",
  "Telecom",
  "Healthcare",
  "E-Commerce",
  "Digital Identity"
];

export const stats = [
  {value: "4+", label: "Years shipping", detail: "production backend systems"},
  {value: "25%", label: "Faster APIs", detail: "query tuning + caching"},
  {value: "94%", label: "Test coverage", detail: "JUnit & Mockito, TDD"},
  {value: "5", label: "Enterprise products", detail: "delivered end to end"}
];

export const about = {
  story: [
    "I'm a backend engineer who believes great software is invisible — it just works, scales, and keeps data secure. My path started with one question: how do systems trust each other, and how do they know who's really on the other end?",
    "Over four years I've shipped production systems across manufacturing, telecom, healthcare, e-commerce and digital-identity domains — enterprise portals, event-driven microservices, and biometric authentication. I care about the whole lifecycle: clean architecture, tuned queries, secure APIs, and zero-downtime deploys under real production traffic.",
    "I'm now looking for senior engineering roles with teams abroad, and I'm open to relocation."
  ],
  philosophy:
    "I don't just write code that works — I build systems that scale, secure, and survive production traffic.",
  brings: [
    {icon: "🏗️", title: "Clean Architecture", text: "Boundaries and layers that age well."},
    {icon: "📈", title: "Performance-Obsessed", text: "Milliseconds are a feature."},
    {icon: "🔐", title: "Security-Minded", text: "Keycloak, OAuth2, RBAC by default."},
    {icon: "☁️", title: "Cloud-Native", text: "Containerized, automated, resilient."},
    {icon: "🧪", title: "Quality-First", text: "TDD, high coverage, static analysis."},
    {icon: "🤝", title: "Team Multiplier", text: "Code reviews, mentoring, clear docs."}
  ]
};

export const expertise = [
  {
    id: "backend",
    title: "Backend & Java",
    blurb: "Scalable services with clean, testable architecture.",
    skills: [
      "Core Java (8+)",
      "Spring Boot",
      "Spring Security",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
      "Microservices",
      "REST APIs",
      "Multithreading"
    ]
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    blurb: "Containerized, automated, resilient deployments.",
    skills: [
      "AWS (EC2 / S3 / RDS)",
      "AWS SDK v2",
      "Docker",
      "Kubernetes",
      "Jenkins CI/CD",
      "Maven",
      "Git"
    ]
  },
  {
    id: "data",
    title: "Data & Messaging",
    blurb: "Fast reads, reliable events, tuned queries.",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Query Optimization",
      "Apache Kafka",
      "Caching"
    ]
  },
  {
    id: "security",
    title: "Security & Quality",
    blurb: "Ship fast without breaking trust.",
    skills: [
      "Keycloak",
      "OAuth2 / OIDC",
      "JWT & RBAC",
      "JUnit / Mockito",
      "SonarQube",
      "TDD",
      "Agile / Scrum"
    ]
  }
];

// Freelance Services section — hidden while job hunting (sponsoring employers
// want a full-time commitment). Flip to true to bring the section back.
export const showServices = false;

// Freelance-facing service offerings ("How I can help")
export const services = [
  {
    icon: "🔌",
    title: "Backend & API Development",
    text: "Robust Java / Spring Boot REST APIs and business logic, built to scale and easy to maintain."
  },
  {
    icon: "🧩",
    title: "Microservices Architecture",
    text: "Event-driven microservices with Kafka, clean boundaries and reliable inter-service communication."
  },
  {
    icon: "🔐",
    title: "Auth & Security Integration",
    text: "Keycloak, OAuth2, JWT and role-based access control — secure your application the right way."
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    text: "AWS deployments, Docker, Kubernetes and Jenkins CI/CD pipelines for zero-downtime releases."
  },
  {
    icon: "🗄️",
    title: "Database Design & Tuning",
    text: "Schema design and query optimization across MySQL, PostgreSQL and MongoDB."
  },
  {
    icon: "⚙️",
    title: "Legacy Modernization",
    text: "Refactor, migrate (e.g. AWS SDK v2) and performance-tune existing systems and services."
  }
];

export const experience = [
  {
    role: "Senior Software Developer L1",
    company: "Mantra Smart Identity Pvt Ltd",
    domain: "Digital Identity",
    url: "https://mantraidentity.com/",
    logo: BASE + "images/companies/mantra.png",
    date: "Nov 2025 — Present",
    summary:
      "Building secure enterprise applications for biometric & digital-identity products with clean architecture.",
    kpis: ["Biometric systems", "Keycloak / OAuth2", "Liveness & anti-spoofing"],
    points: [
      "Build and maintain secure enterprise applications in Java, Spring Boot & microservices for biometric and digital-identity products.",
      "Implement identity & access management with Keycloak, OAuth2 and role-based authorization.",
      "Integrate digital-identity workflows and authentication modules, including liveness detection and anti-spoofing in biometric verification.",
      "Migrated Amazon S3 integrations from AWS SDK v1 to v2, and tuned throughput with multithreading.",
      "Resolve complex production issues through root-cause analysis and ship permanent fixes.",
      "Mentor junior developers, lead code reviews and contribute to architecture and design discussions."
    ]
  },
  {
    role: "Software Engineer",
    company: "Alticon Technologies Pvt Ltd (Raapyd)",
    domain: "Manufacturing · Healthcare · E-Commerce",
    url: "https://www.raapyd.com/",
    logo: BASE + "images/companies/raapyd.jpg",
    date: "Feb 2024 — Sep 2025",
    summary:
      "Designed and delivered five enterprise products on a microservices architecture, end to end.",
    kpis: ["25% faster APIs", "Zero-downtime deploys", "5 products"],
    points: [
      "Built five enterprise products on Spring Boot microservices: Vendor Portal, CMMS, E-Catalog, Health Nexus & Commerce Portal.",
      "Secured all five with Keycloak authentication and role-based access control.",
      "Built file-management services on Amazon S3, with EC2 and RDS.",
      "Cut E-Catalog API response times by ~25% through MySQL / PostgreSQL query tuning and caching.",
      "Containerized services with Docker on Kubernetes and automated Jenkins CI/CD for zero-downtime releases.",
      "Turned client and business-analyst requirements into technical designs in Agile Scrum, and supported production deployments."
    ]
  },
  {
    role: "Java Software Engineer",
    company: "Aividtechvision Pvt Ltd",
    domain: "Telecom",
    url: "https://aivid.ai/",
    logo: BASE + "images/companies/aivid.jpg",
    date: "Aug 2022 — Jan 2024",
    summary:
      "Built a B2B CPQ platform with complex pricing workflows for an enterprise telecom client.",
    kpis: ["94% test coverage", "~30% faster queries"],
    points: [
      "Built a B2B configure-price-quote (CPQ) portal with complex pricing workflows for an enterprise telecom client, using Spring Boot & MongoDB.",
      "Implemented business logic with Spring Data JPA & Hibernate, and improved database query performance by ~30%.",
      "Integrated Apache Kafka events between services, cutting data-sync delays from minutes to seconds.",
      "Secured role-based APIs with JWT & Spring Security across five microservices.",
      "Reached 94%+ unit-test coverage with JUnit & Mockito, and added SonarQube quality checks."
    ]
  }
];

export const projects = [
  {
    id: "P-01",
    name: "Biometric Identity Platform",
    org: "Mantra Smart Identity",
    url: "https://mantraidentity.com/",
    year: "2025",
    tags: ["Java", "Spring Boot", "Keycloak", "Biometrics"],
    desc:
      "Authentication and authorization modules for digital-identity workflows, with liveness detection and anti-spoofing built into biometric verification pipelines. Secured with Keycloak & OAuth2 on a clean microservice architecture.",
    metric: "Biometric + IAM"
  },
  {
    id: "P-02",
    name: "Vendor Portal & CMMS",
    org: "Alticon (Raapyd)",
    url: "https://www.raapyd.com/",
    year: "2024",
    tags: ["Spring Boot", "AWS", "Kubernetes", "Keycloak"],
    desc:
      "A vendor-onboarding portal with secure role-based access, plus a CMMS with preventive-maintenance scheduling and work-order management. Spring Boot microservices on AWS EC2/S3/RDS, Dockerized on Kubernetes, secured with Keycloak.",
    metric: "Keycloak RBAC"
  },
  {
    id: "P-03",
    name: "E-Catalog & Catalog Management",
    org: "Alticon (Raapyd)",
    url: "https://www.raapyd.com/",
    year: "2024",
    tags: ["MySQL", "PostgreSQL", "Caching", "Jenkins"],
    desc:
      "Hierarchical product catalogs with advanced search and filtering for enterprise clients. Tuned MySQL / PostgreSQL queries and caching cut API response times ~25%, with Jenkins CI/CD enabling zero-downtime deploys.",
    metric: "-25% API latency"
  },
  {
    id: "P-04",
    name: "B2B CPQ Portal",
    org: "Aividtechvision",
    url: "https://aivid.ai/",
    year: "2023",
    tags: ["Spring Boot", "MongoDB", "Kafka", "JWT"],
    desc:
      "A Configure-Price-Quote platform for an enterprise telecom client. Kafka-driven events cut data-sync delays from minutes to seconds; role-based APIs secured with JWT across 5 microservices; 94%+ test coverage with SonarQube quality checks.",
    metric: "94% coverage"
  },
  {
    id: "P-05",
    name: "Health Nexus & Commerce Platform",
    org: "Alticon (Raapyd)",
    url: "https://www.raapyd.com/",
    year: "2025",
    tags: ["Spring Boot", "Keycloak", "AWS", "PostgreSQL"],
    desc:
      "Contributed to Health Nexus (healthcare management) and a B2B Commerce Portal — building secure Spring Boot microservices, Keycloak-based access control, AWS-backed file services and optimized PostgreSQL data layers.",
    metric: "Multi-product delivery"
  }
];

// Public code a reviewer can read. Each entry renders as a wide card at the
// top of the Work section; nothing renders while the list is empty.
export const openSource = [
  {
    name: "order-saga",
    url: "https://github.com/Om781/order-saga",
    year: "2026",
    desc:
      "An order service and an inventory service that agree on every order through a choreographed saga on Kafka, with no distributed transaction. Browsers sign in through a gateway acting as a backend for frontend (authorization code + PKCE, no tokens in the browser), and the services call each other with client-credentials tokens from Keycloak.",
    flow: ["OrderPlaced", "StockReserved", "CONFIRMED"],
    highlights: [
      "Transactional outbox: no lost events, and orders are still accepted while Kafka is down",
      "Idempotent consumers, retries with back-off and dead-letter topics",
      "Stock that can't go negative, even with 20 buyers racing for 5 units",
      "110 tests, 47 of them against real PostgreSQL, Kafka or Keycloak (Testcontainers); CI runs the whole stack"
    ],
    tags: ["Java 25", "Spring Boot 4", "Apache Kafka", "Keycloak", "PostgreSQL", "Testcontainers", "Docker"],
    metric: "v1.0.0 · MIT"
  }
];

export const education = {
  school: "Birla Vishvakarma Mahavidyalaya (BVM), Gujarat Technological University",
  degree: "B.Tech in Information Technology",
  date: "2018 — 2022",
  detail: "CPI 7.51 / 10 · First Class with Distinction"
};

export const techMarquee = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "Hibernate",
  "Microservices",
  "REST APIs",
  "AWS",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "Apache Kafka",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Keycloak",
  "OAuth2",
  "JWT",
  "Git",
  "Maven",
  "JUnit",
  "Mockito",
  "SonarQube"
];

export const nav = [
  {label: "About", href: "#about"},
  {label: "Expertise", href: "#expertise"},
  {label: "Experience", href: "#experience"},
  {label: "Work", href: "#work"},
  ...(showServices ? [{label: "Services", href: "#services"}] : []),
  {label: "Contact", href: "#contact"}
].map((n, i) => ({...n, id: String(i + 1).padStart(2, "0")}));

// Section index ("01", "02", …) for a nav target, e.g. sectionIndex("#contact")
export const sectionIndex = (href) => nav.find((n) => n.href === href)?.id;
