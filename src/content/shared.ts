import type { ImageMetadata } from "astro";
import leaksight from "../assets/leaksight.png";
import bugtracker from "../assets/bugtracker.png";
import baskit from "../assets/baskit.png";
import hubly from "../assets/hubly.png";
import inkwell from "../assets/inkwell.png";

/** Language-independent data. Text that needs translating lives in en.ts / fr.ts. */

export const skillGroups = [
  {
    id: "backend",
    items: [
      "PHP",
      "Laravel",
      "Symfony",
      "API Platform",
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Cloud",
      "Hibernate / JPA",
      "NestJS",
      "Prisma",
      "Python",
      "FastAPI",
      "Doctrine ORM",
      "REST APIs",
      "JWT",
      "RBAC",
      "Maven",
    ],
  },
  {
    id: "frontend",
    items: [
      "React",
      "Inertia.js",
      "Angular",
      "TypeScript",
      "RxJS",
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],
  },
  { id: "databases", items: ["PostgreSQL", "MySQL", "SQL", "MongoDB", "Redis"] },
  {
    id: "devops",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "GitHub Actions (CI/CD)",
      "Flyway",
      "Postman",
      "JUnit",
      "Mockito",
      "Pest",
      "PHPUnit",
      "Playwright",
      "Jira",
    ],
  },
  { id: "ai", items: ["LLM APIs (OpenRouter, Groq)", "AssemblyAI", "Claude Code", "Codex"] },
  // Spoken languages are translated, so their items live in en.ts / fr.ts.
  { id: "languages", items: [] },
] as const;

export type SkillId = (typeof skillGroups)[number]["id"];

interface ProjectMeta {
  /** Screenshot. Leave undefined to render a typographic placeholder tile instead. */
  image?: ImageMetadata;
  /** Set when `image` is a square logo rather than a screenshot: it is shown whole, not cropped to fill. */
  logo?: boolean;
  /** Source code (GitHub). */
  href: string;
  /** Hosted version. Leave undefined while a project is not deployed: its button renders disabled. */
  liveUrl?: string;
  stack: string[];
}

// TODO(repo links): Hubly, Mentora, ShopSense, ledgerline and Baskit point at the GitHub profile
// until their repository URLs are added here.
export const projectMeta: Record<string, ProjectMeta> = {
  baskit: {
    image: baskit,
    logo: true,
    href: "https://github.com/GHYounesse/baskit",
    liveUrl: "https://shop.younesghalloum.dev",
    stack: ["Laravel", "React", "Inertia.js", "Stripe"],
  },
  bugtracker: {
    image: bugtracker,
    logo: true,
    href: "https://github.com/GHYounesse/BugTracker",
    liveUrl: "https://bugtracker.younesghalloum.dev",
    stack: ["Symfony", "PostgreSQL", "API Platform", "Docker"],
  },
  hubly: {
    image: hubly,
    logo: true,
    href: "https://github.com/GHYounesse/Hubly",
    liveUrl: "https://hubly.younesghalloum.dev",
    stack: ["Symfony", "PostgreSQL", "Docker", "Tailwind"],
  },
  leaksight: {
    image: leaksight,
    logo: true,
    href: "https://github.com/GHYounesse/LeakSight-Backend",
    liveUrl: "https://leaksight.younesghalloum.dev",
    stack: ["FastAPI", "MongoDB", "Redis", "Angular", "WebSocket", "Docker"],
  },
  inkwell: {
    image: inkwell,
    logo: true,
    href: "https://github.com/GHYounesse/inkwell-blog",
    liveUrl: "https://inkwell.younesghalloum.dev",
    stack: ["Django", "React", "TypeScript", "Tailwind CSS", "Docker"],
  },
  shopsense: {
    href: "https://github.com/GHYounesse/shopsense",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "Stripe"],
  },
  mentora: {
    href: "https://github.com/GHYounesse/mentora",
    stack: ["Angular", "Spring Boot", "PostgreSQL", "JWT"],
  },
  ledgerline: {
    href: "https://github.com/GHYounesse/ledgerline",
    stack: ["Java", "Spring Boot", "Spring Cloud", "Redis", "Docker"],
  },
};

export const timelinePeriods = [
  "Jan 2026 - Oct 2026",
  "2024 - 2026",
  "Jul 2025 - Sep 2025",
  "Oct 2024 - May 2025",
  "2022 - 2023",
  "2020 - 2022",
];
