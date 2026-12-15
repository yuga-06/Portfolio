// All the text shown on the site lives here, so it can be edited in one place.
// Entries marked "placeholder" are sample content to be replaced with real details.

export const profile = {
  name: "Yuga",
  brand: "YUGA",
  greeting: "Hello, I'm Yuga",
  roles: "Aspiring Software Developer | Full Stack Developer",
  intro:
    "I design and build innovative, user-friendly and scalable applications — from thoughtful interfaces to the dependable systems behind them.",
  about: [
    "I'm a software developer who enjoys turning ideas into clean, reliable products. I work across the full stack, with Java and Spring Boot on the server and React on the front end.",
    "I'm currently looking for internships and entry-level roles where I can learn from a strong team, take ownership of real features and keep growing as an engineer.",
  ],
  // placeholder contact details
  email: "yugayashini.v.2025.cse@rajalakshmi.edu.in",
  location: "Chennai, India",
  links: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const skills = [
  { name: "Java", level: 90 },
  { name: "Python", level: 80 },
  { name: "JavaScript", level: 85 },
  { name: "React.js", level: 85 },
  { name: "HTML & CSS", level: 92 },
  { name: "Spring Boot", level: 78 },
  { name: "MySQL", level: 82 },
  { name: "PostgreSQL", level: 75 },
  { name: "Git & GitHub", level: 88 },
];

// placeholder experience
export const experience = [
  {
    company: "Company Name",
    role: "Full Stack Developer Intern",
    duration: "Jan 2026 — Present",
    description:
      "Built and shipped features for a customer-facing web app using React and Spring Boot, and improved page load times by reworking data fetching.",
  },
  {
    company: "Company Name",
    role: "Software Development Intern",
    duration: "Jun 2025 — Aug 2025",
    description:
      "Developed REST services in Java, wrote database queries for reporting screens and fixed defects found during testing.",
  },
  {
    company: "College Technical Club",
    role: "Web Development Lead",
    duration: "2024 — 2025",
    description:
      "Led a small team building the club's event site and ran workshops introducing juniors to Git and modern front-end development.",
  },
];

// placeholder education
export const education = [
  {
    institution: "University / College Name",
    degree: "Bachelor of Engineering",
    department: "Computer Science and Engineering",
    year: "2026",
    performance: "CGPA 8.5 / 10",
  },
  {
    institution: "Higher Secondary School Name",
    degree: "Higher Secondary Certificate (Class XII)",
    department: "Computer Science",
    year: "2022",
    performance: "90%",
  },
  {
    institution: "Secondary School Name",
    degree: "Secondary School Certificate (Class X)",
    department: "General",
    year: "2020",
    performance: "92%",
  },
];

export const services = [
  {
    title: "Web Development",
    description:
      "Fast, accessible websites and web apps that look right on every screen, built with React and modern CSS.",
  },
  {
    title: "Full Stack Applications",
    description:
      "Complete products from interface to server, with clear structure that stays easy to extend as they grow.",
  },
  {
    title: "Backend & APIs",
    description:
      "Secure, well-documented services in Java and Spring Boot that other apps can depend on.",
  },
  {
    title: "Database Design",
    description:
      "Well-modelled MySQL and PostgreSQL databases with efficient queries and dependable data.",
  },
];

// placeholder projects
export const projects = [
  {
    key: "shop",
    title: "Online Store Dashboard",
    summary:
      "A storefront with product management, orders and sales insights for small sellers.",
    tags: ["React.js", "Spring Boot", "MySQL"],
    href: "https://github.com/",
  },
  {
    key: "tasks",
    title: "Team Task Board",
    summary:
      "A shared board for planning work, with drag-and-drop cards, deadlines and progress tracking.",
    tags: ["JavaScript", "React.js", "PostgreSQL"],
    href: "https://github.com/",
  },
  {
    key: "portal",
    title: "Student Management Portal",
    summary:
      "A portal for student records, attendance and results with separate staff and student views.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    href: "https://github.com/",
  },
] as const;
