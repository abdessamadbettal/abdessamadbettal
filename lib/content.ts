/**
 * Everything on the page comes from the profile README — nothing invented.
 * No client work, no case studies, no metrics that were never measured.
 */

/* -------------------------------------------------------------------------- */
/* Intro                                                                       */
/* -------------------------------------------------------------------------- */

export const intro = {
  paragraphs: [
    "I'm a Full Stack Developer with over 5 years of experience building robust, scalable web applications. Most of that time has gone into REST APIs with Laravel, backed by MySQL and MongoDB, and interfaces built in React, Next.js and Vue.",
    "I graduated from YouCode — Université Mohammed VI Polytechnique, and I'm currently going deeper on systems design and cloud architecture. Outside client work I contribute to open source and take on freelance projects that solve real problems.",
  ],
  facts: [
    { label: "Experience", value: "5+ years" },
    { label: "Based in", value: "Safi, Morocco" },
    { label: "Studied at", value: "YouCode, UM6P" },
    { label: "Open to", value: "Remote & freelance" },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Tech stack — grouped exactly as the README groups it                        */
/* -------------------------------------------------------------------------- */

export type StackGroup = {
  id: string;
  title: string;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["PHP 8", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    title: "Front-end",
    items: [
      "React",
      "Next.js",
      "Vue.js 3",
      "Nuxt",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    title: "Back-end",
    items: [
      "Laravel",
      "Symfony",
      "Node.js",
      "Express.js",
      "NestJS",
      "REST API",
      "GraphQL",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    items: [
      "Docker",
      "AWS",
      "DigitalOcean",
      "GitHub Actions",
      "GitLab CI",
      "Linux",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Security",
    items: [
      "Microservices",
      "MVC",
      "DDD",
      "SOLID",
      "OAuth 2.0",
      "JWT",
      "OWASP",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    items: ["Git", "GitHub", "GitLab", "Postman", "Figma", "Jira", "VS Code"],
  },
  {
    id: "spoken",
    title: "Spoken",
    items: ["Arabic — native", "English — fluent", "French — fluent"],
  },
];

/** Flat list for the scrolling band. */
export const stackMarquee = [
  "Laravel",
  "React",
  "Next.js",
  "Vue.js",
  "Node.js",
  "TypeScript",
  "PHP",
  "MySQL",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS",
  "GitHub Actions",
  "NestJS",
  "Express.js",
  "Tailwind CSS",
  "Linux",
];

/** Focus areas, straight from the README's highlights and goals. */
export const focus = [
  "Full-stack development",
  "RESTful APIs",
  "Cloud computing",
  "Systems design",
  "Open source",
] as const;
