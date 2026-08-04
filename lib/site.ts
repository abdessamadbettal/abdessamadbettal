/**
 * Single source of truth for identity + SEO.
 * Everything that ends up in <head>, JSON-LD, the sitemap or the footer reads
 * from here, so there is exactly one place to correct a fact.
 */

export const site = {
  url: "https://www.abdessamad.me",
  name: "Abdessamad Bettal",
  initials: "ABDESSAMAD",
  jobTitle: "Full Stack Developer",
  shortTitle: "Full Stack Developer",
  tagline:
    "Building robust, scalable web applications — REST APIs in Laravel, interfaces in React, Next.js and Vue.",
  description:
    "Abdessamad Bettal is a Full Stack Developer with 5+ years of experience building robust, scalable web applications — REST APIs with Laravel, databases in MySQL and MongoDB, and interfaces in React, Next.js and Vue. Based in Safi, Morocco. Open to remote and freelance work.",
  locale: "en_US",
  location: {
    city: "Safi",
    region: "Safi-Marrakesh",
    country: "Morocco",
    countryCode: "MA",
  },
  email: "abdessamadbattal@gmail.com",
  phone: "+212633477807",
  phoneDisplay: "+212 633 477 807",
  yearsExperience: 5,
  availability: "Open to remote roles & freelance",
  linkedIn: "https://linkedin.com/in/abdessamadbettal",
  socials: {
    github: "https://github.com/abdessamadbettal",
    linkedin: "https://linkedin.com/in/abdessamadbettal",
  },
  /** Feeds keywords, JSON-LD `knowsAbout` and the stack marquee. */
  keywords: [
    "Full-Stack Developer",
    "Laravel Developer",
    "Symfony Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "React Developer",
    "Node.js Developer",
    "DevOps Engineer",
    "REST API",
    "GraphQL",
    "AWS",
    "Docker",
    "CI/CD",
    "PHP 8",
    "TypeScript",
    "Morocco",
    "Remote Developer",
  ],
} as const;

export const navLinks = [
  { href: "#top", label: "Intro" },
  { href: "#tech", label: "Tech" },
  { href: "#contact", label: "Contact" },
] as const;
